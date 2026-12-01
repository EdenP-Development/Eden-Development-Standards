package org.edenstarter.demo
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.assertIsDisplayed
import org.junit.Rule
import org.junit.Test
class StarterTest {
    @get:Rule val compose = createAndroidComposeRule<MainActivity>()
    @Test fun counterInteractionAndRecreation() {
        compose.onNodeWithText("Count: 0").assertIsDisplayed()
        compose.onNodeWithText("Add one").performClick()
        compose.onNodeWithText("Count: 1").assertIsDisplayed()
        compose.activityRule.scenario.recreate()
        compose.onNodeWithText("Count: 1").assertIsDisplayed()
    }
}
