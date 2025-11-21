import { App, FuzzySuggestModal, Notice, Plugin, TFile, TFolder, normalizePath } from 'obsidian';

export default class CopyToPlugin extends Plugin {
	async onload() {
		this.registerEvent(
			this.app.workspace.on("file-menu", (menu, file) => {
				if (file instanceof TFile) {
					menu.addItem((item) => {
						item
							.setTitle("Store copy in...")
							.setIcon("copy")
							.onClick(async () => {
								new FolderSelectionModal(this.app, file).open();
							});
					});
				}
			})
		);
	}

	onunload() {

	}
}

class FolderSelectionModal extends FuzzySuggestModal<TFolder> {
	file: TFile;

	constructor(app: App, file: TFile) {
		super(app);
		this.file = file;
	}

	getItems(): TFolder[] {
		const folders: TFolder[] = [];
		this.app.vault.getAllLoadedFiles().forEach((file) => {
			if (file instanceof TFolder) {
				folders.push(file);
			}
		});
		return folders;
	}

	getItemText(item: TFolder): string {
		return item.path;
	}

	async onChooseItem(item: TFolder, evt: MouseEvent | KeyboardEvent) {
		try {
			const newPath = normalizePath(`${item.path}/${this.file.name}`);
			
			// Check if file already exists
			const exists = this.app.vault.getAbstractFileByPath(newPath);
			if (exists) {
				new Notice(`File already exists in ${item.path}`);
				return;
			}

			await this.app.vault.copy(this.file, newPath);
			new Notice(`Copied ${this.file.name} to ${item.path}`);
		} catch (error) {
			new Notice(`Failed to copy file: ${error}`);
			console.error(error);
		}
	}
}
