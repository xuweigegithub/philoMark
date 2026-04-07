package com.philomark.intellij.startup

import com.intellij.openapi.project.Project
import com.intellij.openapi.startup.StartupActivity
import com.philomark.intellij.services.PhiloMarkSettingsService
import com.philomark.intellij.welcome.WelcomePanel

/**
 * Startup activity - equivalent to VS Code extension activation.
 *
 * Runs when a project is opened. Shows welcome page on first launch,
 * mirroring the VS Code extension's behavior in activate().
 */
class WelcomeStartupActivity : StartupActivity, StartupActivity.DumbAware {

    override fun runActivity(project: Project) {
        val settings = PhiloMarkSettingsService.getInstance()

        if (!settings.hasShownWelcome) {
            // Show welcome page on first activation
            WelcomePanel.openWelcome(project)
            settings.hasShownWelcome = true
        }
    }
}
