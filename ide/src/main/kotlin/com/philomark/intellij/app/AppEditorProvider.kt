package com.philomark.intellij.app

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

class AppEditorProvider : FileEditorProvider, DumbAware {

    override fun accept(project: Project, file: VirtualFile): Boolean {
        return file.name == "帮你写 用户页"
    }

    override fun createEditor(project: Project, file: VirtualFile): FileEditor {
        return AppFileEditor(project)
    }

    override fun getEditorTypeId(): String = "philomark-app-editor"

    override fun getPolicy(): FileEditorPolicy = FileEditorPolicy.HIDE_DEFAULT_EDITOR
}

class AppFileEditor(private val project: Project) : FileEditor {

    private val _component: JComponent by lazy {
        AppPanel.createAppContent(project)
    }

    override fun getComponent(): JComponent = _component

    override fun getPreferredFocusedComponent(): JComponent = _component

    override fun getName(): String = "帮你写 用户页"

    override fun setState(state: FileEditorState) {}

    override fun isModified(): Boolean = false

    override fun isValid(): Boolean = true

    override fun addPropertyChangeListener(listener: PropertyChangeListener) {}

    override fun removePropertyChangeListener(listener: PropertyChangeListener) {}

    override fun dispose() {}

    override fun <T : Any?> getUserData(key: Key<T>): T? = null

    override fun <T : Any?> putUserData(key: Key<T>, value: T?) {}
}
