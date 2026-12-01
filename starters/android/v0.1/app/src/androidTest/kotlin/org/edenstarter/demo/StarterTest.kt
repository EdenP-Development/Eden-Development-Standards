package org.edenstarter.demo
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.assertHeightIsAtLeast
import androidx.compose.ui.test.assertWidthIsAtLeast
import androidx.compose.ui.unit.dp
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.assertIsOn
import androidx.compose.ui.test.assertIsOff
import androidx.lifecycle.Lifecycle
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.assertIsEnabled
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.isDisplayed
import androidx.test.platform.app.InstrumentationRegistry
import android.util.AtomicFile
import java.io.File
import org.junit.Rule
import org.junit.Test
import org.junit.Assert.assertArrayEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Assert.assertNotEquals
import org.junit.rules.ExternalResource
import org.junit.rules.RuleChain

class StarterTest {
    private val file get() = File(InstrumentationRegistry.getInstrumentation().targetContext.filesDir,"progress.record")
    private val prefsFile get() = File(file.parentFile,"preferences.record")
    private val clean = object : ExternalResource() {
        override fun before() { AtomicFile(file).delete(); AtomicFile(prefsFile).delete() }
        override fun after() { AtomicFile(file).delete(); AtomicFile(prefsFile).delete() }
    }
    private val compose = createAndroidComposeRule<MainActivity>()
    @get:Rule val rules = RuleChain.outerRule(clean).around(compose)
    private fun waitText(text: String) {
        compose.waitUntil(10000) { compose.onNodeWithText(text).isDisplayed() }
    }
    @Test fun counterInteractionAndRecreation() {
        waitText("Progress ready.")
        compose.onNodeWithText("Count: 0").assertIsDisplayed()
        compose.onNodeWithText("Add one").assertIsEnabled().performClick()
        waitText("Saved locally.")
        compose.onNodeWithText("Count: 1").assertIsDisplayed()
        compose.activityRule.scenario.recreate()
        waitText("Progress ready.")
        compose.onNodeWithText("Count: 1").assertIsDisplayed()
    }
    @Test fun malformedRecordBlocksUiWrites() {
        waitText("Progress ready.")
        val bytes = "broken".toByteArray()
        file.writeBytes(bytes)
        compose.activityRule.scenario.recreate()
        waitText("Progress unavailable or not saved. Restart to retry; existing record was not reset.")
        compose.onNodeWithText("Add one").assertIsNotEnabled()
        assertArrayEquals(bytes,file.readBytes())
    }
    @Test fun preferencesPersistIndependentlyAcrossRecreation() {
        waitText("Progress ready.")
        waitText("Preferences ready.")
        val toggle = compose.onNodeWithContentDescription("Reduce motion")
        toggle.assertIsOff().performClick()
        waitText("Preferences saved.")
        toggle.assertIsOn()
        compose.onNodeWithText("Count: 0").assertIsDisplayed()
        compose.activityRule.scenario.recreate()
        waitText("Preferences ready.")
        toggle.assertIsOn()
        compose.onNodeWithText("Count: 0").assertIsDisplayed()
    }
    @Test fun pauseAndResumeGate() {
        waitText("Progress ready.")
        waitText("Foreground active.")
        val scenario = compose.activityRule.scenario
        var first = 0L
        scenario.onActivity { first = requireNotNull(it.foregroundLease()) }
        scenario.moveToState(Lifecycle.State.STARTED)
        // Compose semantics are only exposed to this test runner when resumed.
        // Inspect the actual gate on the Android main thread while paused.
        scenario.onActivity {
            assertNull(it.foregroundLease())
            assertFalse(it.acceptsForegroundLease(first))
        }
        scenario.moveToState(Lifecycle.State.RESUMED)
        scenario.onActivity {
            val second = requireNotNull(it.foregroundLease())
            assertNotEquals(first, second)
            assertFalse(it.acceptsForegroundLease(first))
            assertTrue(it.acceptsForegroundLease(second))
        }
        waitText("Foreground active.")
        compose.onNodeWithText("Add one").assertIsEnabled()
        compose.onNodeWithText("Count: 0").assertIsDisplayed()
    }
    @Test fun invalidPreferencesDoNotBlockProgress() {
        waitText("Preferences ready.")
        val raw = "bad preference record".toByteArray()
        prefsFile.writeBytes(raw)
        compose.activityRule.scenario.recreate()
        waitText("Preferences unavailable or not saved.")
        compose.onNodeWithContentDescription("Reduce motion").assertIsNotEnabled()
        waitText("Progress ready.")
        compose.onNodeWithText("Add one").assertIsEnabled().performClick()
        waitText("Saved locally.")
        assertArrayEquals(raw,prefsFile.readBytes())
    }
    @Test fun nativeControlsHaveMinimumTargets() {
        waitText("Progress ready.")
        waitText("Preferences ready.")
        compose.onNodeWithTag("progress-action").assertHeightIsAtLeast(48.dp)
        compose.onNodeWithContentDescription("Reduce motion").assertHeightIsAtLeast(48.dp).assertWidthIsAtLeast(48.dp)
    }
}
