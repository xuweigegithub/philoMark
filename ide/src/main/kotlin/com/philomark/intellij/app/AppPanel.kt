package com.philomark.intellij.app

import com.intellij.openapi.fileEditor.FileEditorManager
import com.intellij.openapi.project.Project
import com.intellij.testFramework.LightVirtualFile
import com.philomark.intellij.webview.WebviewManager
import javax.swing.JComponent

object AppPanel {

    private const val APP_FILE_NAME = "帮你写 用户页"

    fun openApp(project: Project) {
        val editorManager = FileEditorManager.getInstance(project)
        for (file in editorManager.openFiles) {
            if (file.name == APP_FILE_NAME) {
                editorManager.openFile(file, true)
                return
            }
        }

        val appFile = LightVirtualFile(APP_FILE_NAME)
        appFile.isWritable = false
        editorManager.openFile(appFile, true)
    }

    fun createAppContent(project: Project): JComponent {
        return WebviewManager.createPanel(project, "app")
    }
}
