package org.edenstarter.demo
import androidx.test.platform.app.InstrumentationRegistry
import org.junit.Assert.*
import org.junit.Test
class LocalAudioFactoryTest {
    @Test fun rejectsUnapprovedResourceBeforePlayback() {
        val context=InstrumentationRegistry.getInstrumentation().targetContext
        val factory=LocalAudioFactory(context, emptyMap())
        assertTrue(runCatching { factory.create("unknown",false) }.isFailure)
    }
}
