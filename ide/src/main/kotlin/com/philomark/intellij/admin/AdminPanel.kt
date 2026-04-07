package com.philomark.intellij.admin

import com.intellij.openapi.fileEditor.FileEditorManager
import com.intellij.openapi.project.Project
import com.intellij.testFramework.LightVirtualFile
import com.philomark.intellij.webview.WebviewManager
import javax.swing.JComponent

object AdminPanel {

    private const val ADMIN_FILE_NAME = "帮你写 管理后台"

    fun openAdmin(project: Project) {
        val editorManager = FileEditorManager.getInstance(project)
        for (file in editorManager.openFiles) {
            if (file.name == ADMIN_FILE_NAME) {
                editorManager.openFile(file, true)
                return
            }
        }

        val adminFile = LightVirtualFile(ADMIN_FILE_NAME)
        adminFile.isWritable = false
        editorManager.openFile(adminFile, true)
    }

    fun createAdminContent(project: Project): JComponent {
        return WebviewManager.createPanel(project, "admin")
    }
}
