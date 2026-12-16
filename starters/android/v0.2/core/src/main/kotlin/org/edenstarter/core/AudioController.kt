package org.edenstarter.core

data class AudioPreferences(val music: Int = 70, val effects: Int = 80, val muted: Boolean = false) {
    init { require(music in 0..100 && effects in 0..100) }
}
object AudioPreferencesCodec : ValueCodec<AudioPreferences> {
    override fun encode(value: AudioPreferences) = "${value.music},${value.effects},${value.muted}"
    override fun decode(text: String): AudioPreferences {
        val parts = text.split(',')
        require(parts.size == 3)
        val value = AudioPreferences(parts[0].toInt(), parts[1].toInt(), when(parts[2]) {
            "true" -> true
            "false" -> false
            else -> error("Invalid mute flag")
        })
        require(encode(value) == text)
        return value
    }
}
interface AudioVoice {
    fun volume(value: Float)
    fun start()
    fun playing(): Boolean
    fun release()
}
fun interface VoiceFactory {
    fun create(asset: String, loop: Boolean): AudioVoice
}
enum class AudioResult { STARTED, INACTIVE, MUTED, LIMIT, FAILED }

/** Single owner/thread; local approved asset identifiers only. No automatic resume. */
class AudioController(private val factory: VoiceFactory, initial: AudioPreferences = AudioPreferences(),
                      private val maxEffects: Int = 8) {
    init { require(maxEffects in 1..32) }
    private var preferences = initial
    private var active = false
    private var closed = false
    private var music: AudioVoice? = null
    private val effects = mutableListOf<AudioVoice>()
    private fun release(voice: AudioVoice) { try { voice.release() } catch (_: Exception) {} }
    private fun level(value: Int) = if (preferences.muted) 0f else value / 100f
    fun setForeground(value: Boolean) {
        if (closed) return
        active = value
        if (!value) stopAll()
    }
    fun settings(): AudioPreferences = preferences
    fun setSettings(value: AudioPreferences) {
        preferences = value
        if (value.muted) { stopAll(); return }
        music?.let { try { it.volume(level(value.music)) } catch (_: Exception) { stopMusic() } }
        val iterator = effects.iterator()
        while (iterator.hasNext()) {
            val voice = iterator.next()
            try { voice.volume(level(value.effects)) }
            catch (_: Exception) { release(voice); iterator.remove() }
        }
    }
    fun reap() {
        val iterator = effects.iterator()
        while (iterator.hasNext()) {
            val voice = iterator.next()
            if (!runCatching { voice.playing() }.getOrDefault(false)) {
                release(voice); iterator.remove()
            }
        }
        music?.let { if (!runCatching { it.playing() }.getOrDefault(false)) stopMusic() }
    }
    private fun create(asset: String, loop: Boolean, volume: Int): AudioVoice? {
        var voice: AudioVoice? = null
        return try {
            voice = factory.create(asset, loop)
            voice.volume(level(volume))
            voice.start()
            voice
        } catch (_: Exception) {
            voice?.let(::release)
            null
        }
    }
    fun playMusic(asset: String): AudioResult {
        if (!active || closed) return AudioResult.INACTIVE
        if (preferences.muted) return AudioResult.MUTED
        stopMusic()
        music = create(asset, true, preferences.music) ?: return AudioResult.FAILED
        return AudioResult.STARTED
    }
    fun playEffect(asset: String): AudioResult {
        if (!active || closed) return AudioResult.INACTIVE
        if (preferences.muted) return AudioResult.MUTED
        reap()
        if (effects.size >= maxEffects) return AudioResult.LIMIT
        effects.add(create(asset, false, preferences.effects) ?: return AudioResult.FAILED)
        return AudioResult.STARTED
    }
    fun stopMusic() { music?.let(::release); music = null }
    fun stopAll() { stopMusic(); effects.forEach(::release); effects.clear() }
    fun close() { active = false; closed = true; stopAll() }
}
