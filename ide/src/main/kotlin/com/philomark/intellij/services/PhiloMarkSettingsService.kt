package com.philomark.intellij.services

import com.intellij.openapi.application.ApplicationManager
import com.intellij.openapi.components.PersistentStateComponent
import com.intellij.openapi.components.State
import com.intellij.openapi.components.Storage

/**
 * Application-level settings service - equivalent to VS Code's globalState.
 *
 * Persists plugin state across IDE restarts, similar to
 * context.globalState in the VS Code extension.
 */
@State(
    name = "PhiloMarkSettings",
    storages = [Storage("PhiloMarkSettings.xml")]
)
class PhiloMarkSettingsService : PersistentStateComponent<PhiloMarkSettingsService.State> {

    data class State(
        var hasShownWelcome: Boolean = false
    )

    private var myState = State()

    override fun getState(): State = myState

    override fun loadState(state: State) {
        myState = state
    }

    var hasShownWelcome: Boolean
        get() = myState.hasShownWelcome
        set(value) {
            myState.hasShownWelcome = value
        }

    companion object {
        fun getInstance(): PhiloMarkSettingsService {
            return ApplicationManager.getApplication().getService(PhiloMarkSettingsService::class.java)
        }
    }
}
