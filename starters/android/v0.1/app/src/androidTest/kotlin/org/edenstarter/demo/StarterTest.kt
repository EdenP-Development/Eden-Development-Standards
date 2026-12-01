package org.edenstarter.demo
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.onNodeWithText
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
import org.junit.rules.ExternalResource
import org.junit.rules.RuleChain

class StarterTest {
    private val file get() = File(InstrumentationRegistry.getInstrumentation().targetContext.filesDir,"progress.record")
    private val clean = object : ExternalResource() {
        override fun before() { AtomicFile(file).delete() }
        override fun after() { AtomicFile(file).delete() }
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
}
