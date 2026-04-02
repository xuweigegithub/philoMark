import * as vscode from 'vscode';
import { WelcomePanel } from './welcomePanel';
import { SidebarViewProvider } from './sidebarViewProvider';

export function activate(context: vscode.ExtensionContext) {
	console.log('Congratulations, your extension "code4u" is now active!');

	// Register sidebar webview provider
	const sidebarProvider = new SidebarViewProvider(context.extensionUri);
	context.subscriptions.push(
		vscode.window.registerWebviewViewProvider(
			SidebarViewProvider.viewType,
			sidebarProvider
		)
	);

	// Hello World command
	const helloDisposable = vscode.commands.registerCommand('code4u.helloWorld', () => {
		vscode.window.showInformationMessage('Hello World from Code4U!');
	});

	// Welcome page command
	const welcomeDisposable = vscode.commands.registerCommand('code4u.welcome', () => {
		WelcomePanel.createOrShow(context.extensionUri);
	});

	context.subscriptions.push(helloDisposable, welcomeDisposable);

	// Auto-show welcome page on first activation
	const hasShownWelcome = context.globalState.get<boolean>('hasShownWelcome');
	if (!hasShownWelcome) {
		WelcomePanel.createOrShow(context.extensionUri);
		context.globalState.update('hasShownWelcome', true);
	}
}

export function deactivate() {}

