package org.edenstarter.demo

import android.os.Handler
import android.os.HandlerThread
import android.os.SystemClock
import androidx.test.platform.app.InstrumentationRegistry
import org.edenstarter.core.*
import org.junit.Assert.*
import org.junit.Test
import java.util.concurrent.FutureTask
import java.util.concurrent.TimeUnit

private fun <T> diagnostic(stage: String, block: () -> T): T = try { block() }
catch (e: Exception) { throw AssertionError("Native media $stage: ${e.javaClass.name}: ${e.message}", e) }

class NativePlaybackTest {
    private class TrackingVoice(private val delegate: AudioVoice) : AudioVoice by delegate {
        var released = false
            private set
        override fun release() { delegate.release(); released = true }
        override fun start() = diagnostic("start") { delegate.start() }
        override fun volume(value: Float) = diagnostic("volume") { delegate.volume(value) }
    }
    private fun onAudioThread(block: () -> Unit) {
        val thread = HandlerThread("starter-media-test").apply { start() }
        val task = FutureTask<Unit> { block() }
        try {
            check(Handler(thread.looper).post(task))
            task.get(25, TimeUnit.SECONDS)
        } finally {
            thread.quitSafely()
            thread.join(3000)
        }
    }
    private fun factory(): LocalAudioFactory {
        val context = InstrumentationRegistry.getInstrumentation().context
        val id = context.resources.getIdentifier("starter_test_tone", "raw", context.packageName)
        assertNotEquals(0, id)
        context.resources.openRawResourceFd(id).use { fd ->
            assertNotNull(fd)
            assertEquals(32044L, requireNotNull(fd).length)
        }
        return LocalAudioFactory(context, mapOf("tone" to id))
    }
    private fun awaitPlaying(voice: AudioVoice, expected: Boolean) {
        val deadline = SystemClock.elapsedRealtime() + 6000
        while (voice.playing() != expected && SystemClock.elapsedRealtime() < deadline) {
            SystemClock.sleep(40)
        }
        assertEquals(expected, voice.playing())
    }
    @Test fun actualLoopPlaybackAndForegroundCleanup() = onAudioThread {
        val native = factory()
        val voices = mutableListOf<TrackingVoice>()
        val audio = AudioController(VoiceFactory { asset, loop ->
            diagnostic("create/prepare") { TrackingVoice(native.create(asset, loop)).also(voices::add) }
        }, AudioPreferences(0, 0))
        try {
            audio.setForeground(true)
            assertEquals(AudioResult.STARTED, audio.playMusic("tone"))
            awaitPlaying(voices.single(), true)
            SystemClock.sleep(1300)
            assertTrue(voices.single().playing())
            audio.setForeground(false)
            assertTrue(voices.single().released)
            assertEquals(AudioResult.INACTIVE, audio.playMusic("tone"))
            audio.setForeground(true)
            assertEquals(1, voices.size)
            assertEquals(AudioResult.STARTED, audio.playMusic("tone"))
            awaitPlaying(voices.last(), true)
            audio.setSettings(AudioPreferences(0, 0, true))
            assertTrue(voices.all { it.released })
        } finally { audio.close() }
    }
    @Test fun actualEffectCompletionReleasesCapacity() = onAudioThread {
        val native = factory()
        val voices = mutableListOf<TrackingVoice>()
        val audio = AudioController(VoiceFactory { asset, loop ->
            diagnostic("create/prepare") { TrackingVoice(native.create(asset, loop)).also(voices::add) }
        }, AudioPreferences(0, 0), maxEffects = 1)
        try {
            audio.setForeground(true)
            assertEquals(AudioResult.STARTED, audio.playEffect("tone"))
            awaitPlaying(voices.single(), true)
            awaitPlaying(voices.single(), false)
            audio.reap()
            assertTrue(voices.single().released)
            assertEquals(AudioResult.STARTED, audio.playEffect("tone"))
            awaitPlaying(voices.last(), true)
        } finally { audio.close() }
        assertTrue(voices.all { it.released })
    }
}
