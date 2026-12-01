package org.edenstarter.core
import org.junit.Assert.*
import org.junit.Test
class AudioControllerTest {
    private class Voice : AudioVoice {
        var level = -1f
        var started = false
        var released = false
        var fail = false
        override fun volume(value: Float) { level = value }
        override fun start() { if (fail) error("start"); started = true }
        override fun playing() = started && !released
        override fun release() { released = true }
    }
    private class Fixture(limit: Int = 2) {
        val voices = mutableListOf<Voice>()
        val loops = mutableListOf<Boolean>()
        val audio = AudioController(VoiceFactory { _, loop -> loops.add(loop); Voice().also(voices::add) }, maxEffects = limit)
        init { audio.setForeground(true) }
    }
    @Test fun independentLevelsAndLiveUpdate() {
        val f = Fixture()
        assertEquals(AudioResult.STARTED, f.audio.playMusic("music"))
        assertEquals(AudioResult.STARTED, f.audio.playEffect("effect"))
        assertEquals(listOf(true,false), f.loops)
        assertEquals(.7f, f.voices[0].level)
        assertEquals(.8f, f.voices[1].level)
        f.audio.setSettings(AudioPreferences(20,40))
        assertEquals(.2f, f.voices[0].level)
        assertEquals(.4f, f.voices[1].level)
    }
    @Test fun musicReplacement() {
        val f=Fixture(); f.audio.playMusic("a"); f.audio.playMusic("b")
        assertTrue(f.voices.first().released); assertFalse(f.voices.last().released)
    }
    @Test fun boundedEffectsAndReaping() {
        val f=Fixture(); f.audio.playEffect("a"); f.audio.playEffect("b")
        assertEquals(AudioResult.LIMIT,f.audio.playEffect("c"))
        f.voices.first().started=false
        assertEquals(AudioResult.STARTED,f.audio.playEffect("c"))
        assertTrue(f.voices.first().released)
    }
    @Test fun pauseReleasesWithoutResume() {
        val f=Fixture(); f.audio.playMusic("a"); f.audio.playEffect("b")
        f.audio.setForeground(false)
        assertTrue(f.voices.all{it.released})
        assertEquals(AudioResult.INACTIVE,f.audio.playMusic("c"))
        f.audio.setForeground(true)
        assertEquals(2,f.voices.size)
    }
    @Test fun muteAndUnmuteDoNotResume() {
        val f=Fixture(); f.audio.playMusic("a")
        f.audio.setSettings(AudioPreferences(muted=true))
        assertTrue(f.voices.first().released)
        assertEquals(AudioResult.MUTED,f.audio.playEffect("b"))
        f.audio.setSettings(AudioPreferences())
        assertEquals(1,f.voices.size)
    }
    @Test fun failedStartReleasesVoice() {
        val voice=Voice().apply{fail=true}
        val a=AudioController(VoiceFactory{_,_->voice})
        a.setForeground(true)
        assertEquals(AudioResult.FAILED,a.playMusic("a"))
        assertTrue(voice.released)
    }
    @Test fun closeIsTerminal() {
        val f=Fixture(); f.audio.playMusic("a"); f.audio.close(); f.audio.close()
        f.audio.setForeground(true)
        assertEquals(AudioResult.INACTIVE,f.audio.playMusic("a"))
        assertTrue(f.voices.first().released)
    }
    @Test fun strictPreferenceCodec() {
        val p=AudioPreferences(0,100,true)
        assertEquals(p,AudioPreferencesCodec.decode(AudioPreferencesCodec.encode(p)))
        for(s in listOf("101,1,false","1,-1,true","1,2,TRUE","01,2,false","1,2,false,extra")) {
            assertTrue(runCatching { AudioPreferencesCodec.decode(s) }.isFailure)
        }
    }
}
