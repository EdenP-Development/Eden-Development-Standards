package org.edenstarter.demo

import android.content.Context
import android.media.AudioAttributes
import android.media.MediaPlayer
import org.edenstarter.core.AudioVoice
import org.edenstarter.core.VoiceFactory

/** Explicit resource allowlist, no URL/network input. Prepare on a dedicated owner thread. */
class LocalAudioFactory(context: Context, approved: Map<String, Int>) : VoiceFactory {
    // Keep the supplied resource namespace (including test/split/package contexts).
    private val sourceResources = context.resources
    private val resources = approved.toMap()
    override fun create(asset: String, loop: Boolean): AudioVoice {
        val id = requireNotNull(resources[asset]) { "Unknown local audio asset" }
        val player = MediaPlayer()
        try {
            player.setAudioAttributes(AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_GAME)
                .setContentType(if (loop) AudioAttributes.CONTENT_TYPE_MUSIC else AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build())
            sourceResources.openRawResourceFd(id).use { fd ->
                requireNotNull(fd)
                player.setDataSource(fd.fileDescriptor, fd.startOffset, fd.length)
            }
            player.isLooping = loop
            player.prepare()
            return object : AudioVoice {
                override fun volume(value: Float) { player.setVolume(value,value) }
                override fun start() { player.start() }
                override fun playing() = player.isPlaying
                override fun release() { player.release() }
            }
        } catch (e: Exception) {
            try { player.release() } catch (cleanup: Exception) { e.addSuppressed(cleanup) }
            throw e
        }
    }
}
