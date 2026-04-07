package com.philomark.intellij.welcome

import com.intellij.openapi.fileEditor.FileEditor
import com.intellij.openapi.fileEditor.FileEditorPolicy
import com.intellij.openapi.fileEditor.FileEditorProvider
import com.intellij.openapi.fileEditor.FileEditorState
import com.intellij.openapi.project.DumbAware
import com.intellij.openapi.project.Project
import com.intellij.openapi.util.Key
import com.intellij.openapi.vfs.VirtualFile
import java.beans.PropertyChangeListener
import javax.swing.JComponent

/**
 * FileEditorProvider for the Welcome panel.
 * 
 * This allows IntelliJ to open a custom editor tab for
 * the 帮你写 welcome page, similar to how VS Code 
 * opens webview panels in the editor area.
 */
class WelcomeEditorProvider : FileEditorProvider, DumbAware {

    override fun accept(project: Project, file: VirtualFile): Boolean {
        return file.name == "帮你写 Welcome"
    }

    override fun createEditor(project: Project, file: VirtualFile): FileEditor {
        return WelcomeFileEditor(project)
    }

    override fun getEditorTypeId(): String = "philomark-welcome-editor"

    override fun getPolicy(): FileEditorPolicy = FileEditorPolicy.HIDE_DEFAULT_EDITOR
}

/**
 * Custom FileEditor that renders the welcome page content.
 */
class WelcomeFileEditor(private val project: Project) : FileEditor {

    private val _component: JComponent by lazy {
        WelcomePanel.createWelcomeContent(project)
    }

    override fun getComponent(): JComponent = _component

    override fun getPreferredFocusedComponent(): JComponent = _component

    override fun getName(): String = "帮你写 Welcome"

    override fun setState(state: FileEditorState) {}

    override fun isModified(): Boolean = false

    override fun isValid(): Boolean = true

    override fun addPropertyChangeListener(listener: PropertyChangeListener) {}

    override fun removePropertyChangeListener(listener: PropertyChangeListener) {}

    override fun dispose() {}

    override fun <T : Any?> getUserData(key: Key<T>): T? = null

    override fun <T : Any?> putUserData(key: Key<T>, value: T?) {}
}
