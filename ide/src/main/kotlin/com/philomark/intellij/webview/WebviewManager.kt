package com.philomark.intellij.webview

import com.intellij.openapi.application.ApplicationManager
import com.intellij.openapi.project.Project
import com.intellij.ide.BrowserUtil
import com.intellij.openapi.fileEditor.FileEditorManager
import com.intellij.openapi.fileTypes.PlainTextFileType
import com.intellij.testFramework.LightVirtualFile
import com.intellij.ui.jcef.JBCefBrowser
import com.intellij.ui.jcef.JBCefJSQuery
import org.cef.browser.CefBrowser
import org.cef.browser.CefFrame
import org.cef.handler.CefLoadHandlerAdapter
import javax.swing.JComponent
import javax.swing.JLabel
import javax.swing.SwingConstants

/**
 * WebviewManager - Manages JCEF browser instances that load the React app.
 *
 * Provides bridge functions for communication between React and Kotlin:
 *   - React calls Kotlin via `bridge.invoke('command', payload)`
 *   - Kotlin calls React via `window.__bridgeReceive('event', data)`
 */
object WebviewManager {

    /**
     * Create a JCEF panel loaded with the React app.
     *
     * @param project The current project
     * @param panel Which panel to show (e.g., "welcome", "sidebar")
     * @return JComponent containing the JCEF browser, or fallback if JCEF unavailable
     */
    fun createPanel(project: Project, panel: String): JComponent {
        return try {
            createJcefPanel(project, panel)
        } catch (e: Exception) {
            createFallbackPanel(panel)
        }
    }

    private fun createJcefPanel(project: Project, panel: String): JComponent {
        val browser = JBCefBrowser()

        // Register bridge commands
        val bridges = registerBridgeCommands(browser, project)

        // Inject bridge functions after page load
        browser.jbCefClient.addLoadHandler(object : CefLoadHandlerAdapter() {
            override fun onLoadEnd(cefBrowser: CefBrowser, frame: CefFrame, httpStatusCode: Int) {
                val js = bridges.entries.joinToString("\n") { (name, query) ->
                    "window.__bridge_${name} = function(payload) { ${query.inject("payload")} };"
                }
                cefBrowser.executeJavaScript(js, cefBrowser.url, 0)
            }
        }, browser.cefBrowser)

        // Load the React app from resources
        val htmlUrl = this::class.java.getResource("/webview/index.html")
        if (htmlUrl != null) {
            // Read HTML content as text and load it directly. 
            // We use a dummy HTTP URL so that the React router/hash (#panel) works correctly.
            val htmlContent = htmlUrl.readText(Charsets.UTF_8)
            browser.loadHTML(htmlContent, "http://localhost/webview/index.html#${panel}")
        } else {
            // Fallback: load inline HTML if resource not found
            browser.loadHTML("<html><body><h2>Error: webview resources not found</h2></body></html>")
        }

        return browser.component
    }

    /**
     * Register bridge commands that React can invoke.
     * Returns a map of command name -> JBCefJSQuery.
     */
    private fun registerBridgeCommands(
        browser: JBCefBrowser,
        project: Project
    ): Map<String, JBCefJSQuery> {
        val commands = mutableMapOf<String, JBCefJSQuery>()

        // openDocs command
        val openDocsQuery = JBCefJSQuery.create(browser as JBCefBrowser)
        openDocsQuery.addHandler { _ ->
            BrowserUtil.browse("https://plugins.jetbrains.com/docs/intellij/")
            null
        }
        commands["openDocs"] = openDocsQuery

        // newFile command
        val newFileQuery = JBCefJSQuery.create(browser)
        newFileQuery.addHandler { _ ->
            ApplicationManager.getApplication().invokeLater {
                val virtualFile = LightVirtualFile("Untitled.md", PlainTextFileType.INSTANCE, "")
                FileEditorManager.getInstance(project).openFile(virtualFile, true)
            }
            null
        }
        commands["newFile"] = newFileQuery

        // openApp command
        val openAppQuery = JBCefJSQuery.create(browser)
        openAppQuery.addHandler { _ ->
            ApplicationManager.getApplication().invokeLater {
                com.philomark.intellij.app.AppPanel.openApp(project)
            }
            null
        }
        commands["openApp"] = openAppQuery

        // openAdmin command
        val openAdminQuery = JBCefJSQuery.create(browser)
        openAdminQuery.addHandler { _ ->
            ApplicationManager.getApplication().invokeLater {
                com.philomark.intellij.admin.AdminPanel.openAdmin(project)
            }
            null
        }
        commands["openAdmin"] = openAdminQuery

        return commands
    }

    private fun createFallbackPanel(panel: String): JComponent {
        val title = when (panel) {
            "sidebar" -> "帮你写"
            "welcome" -> "Welcome to 帮你写"
            else -> "帮你写"
        }
        return JLabel(
            "<html><center><h2>${title}</h2><p>协同 Markdown 编辑器</p>" +
                    "<p><i>JCEF 不可用，请使用支持 JCEF 的 IDE 版本</i></p></center></html>",
            SwingConstants.CENTER
        )
    }
}
