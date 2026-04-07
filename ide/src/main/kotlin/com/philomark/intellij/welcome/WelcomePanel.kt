package com.philomark.intellij.welcome

import com.intellij.openapi.fileEditor.FileEditorManager
import com.intellij.openapi.project.Project
import com.intellij.testFramework.LightVirtualFile
import com.philomark.intellij.webview.WebviewManager
import javax.swing.JComponent

/**
 * WelcomePanel - equivalent to VS Code's WelcomePanel.
 *
 * In IntelliJ, this is implemented as a custom file editor that opens
 * in the main editor area, similar to how VS Code opens webview panels.
 * Uses the React-based welcome UI via JCEF.
 */
object WelcomePanel {

    private const val WELCOME_FILE_NAME = "帮你写 Welcome"

    fun openWelcome(project: Project) {
        // Check if already open
        val editorManager = FileEditorManager.getInstance(project)
        for (file in editorManager.openFiles) {
            if (file.name == WELCOME_FILE_NAME) {
                editorManager.openFile(file, true)
                return
            }
        }

        // Create a virtual file to represent the welcome tab
        val welcomeFile = LightVirtualFile(WELCOME_FILE_NAME)
        welcomeFile.isWritable = false
        editorManager.openFile(welcomeFile, true)
    }

    /**
     * Creates the welcome page content as a JComponent.
     * Delegates to WebviewManager for React-based rendering.
     */
    fun createWelcomeContent(project: Project): JComponent {
        return WebviewManager.createPanel(project, "welcome")
    }
}
