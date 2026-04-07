import * as vscode from 'vscode';
import { PhiloMarkPanel } from './welcomePanel';
import { SidebarViewProvider } from './sidebarViewProvider';

export function activate(context: vscode.ExtensionContext) {
	console.log('Congratulations, your extension "philomark" is now active!');

	// Register sidebar webview provider
	const sidebarProvider = new SidebarViewProvider(context.extensionUri);
	context.subscriptions.push(
		vscode.window.registerWebviewViewProvider(
			SidebarViewProvider.viewType,
			sidebarProvider
		)
	);

	// Hello World command
	const helloDisposable = vscode.commands.registerCommand('philomark.helloWorld', () => {
		vscode.window.showInformationMessage('Hello World from PhiloMark!');
	});

	// Welcome page command
	const welcomeDisposable = vscode.commands.registerCommand('philomark.welcome', () => {
		PhiloMarkPanel.createOrShow(context.extensionUri, 'welcome', 'Welcome - PhiloMark');
	});

	// Admin page command
	const adminDisposable = vscode.commands.registerCommand('philomark.admin', () => {
		PhiloMarkPanel.createOrShow(context.extensionUri, 'admin', '管理后台 - PhiloMark');
	});

	// App page command
	const appDisposable = vscode.commands.registerCommand('philomark.app', (path?: string) => {
		PhiloMarkPanel.createOrShow(context.extensionUri, 'app', '用户页 - PhiloMark', path);
	});

	context.subscriptions.push(helloDisposable, welcomeDisposable, adminDisposable, appDisposable);

	// Auto-show welcome page on first activation
	const hasShownWelcome = context.globalState.get<boolean>('hasShownWelcome');
	if (!hasShownWelcome) {
		PhiloMarkPanel.createOrShow(context.extensionUri, 'welcome', 'Welcome - PhiloMark');
		context.globalState.update('hasShownWelcome', true);
	}
}

export function deactivate() {}

