const React = require('react')
const ReactDOM = require('react-dom')
const { selection, root } = require('scenegraph')
const os = require('os')
// require('@bit/paitoweb.uibox.uibox-xd/dist/uibox.css')

const DialogInform = require('../dialogs/DialogInform')
const DialogCreateTiles = require('../dialogs/DialogCreateTiles')
const DialogSetup = require('../dialogs/DialogSetup')

let dialog

class PanelController {
    constructor(App) {
        this.App = App
        this.instance = null
        this.rootNode = document.createElement('div')
        this.rootNode.className = `root ${
            os.platform() === 'darwin' ? 'mac' : 'win'
            }`
        //this.rootNode.style.margin="-8px";
        this.attachment = null
            ;['show', 'hide', 'update'].forEach(
                (fn) => (this[fn] = this[fn].bind(this))
            )
    }

    show(event) {
        const App = this.App

        this.attachment = event.node
        this.attachment.appendChild(this.rootNode)

        if (!this.instance) {
            this.instance = ReactDOM.render(
                <App
                    selection={selection}
                    onInform={this.onInform.bind(this)}
                    onShowCreateTiles={this.onShowCreateTiles.bind(this)}
                    onShowSetup={this.onShowSetup.bind(this)}
                />,
                this.rootNode
            )
        }

        this.update()
    }

    hide(event) {
        this.attachment.removeChild(this.rootNode)
    }

    update() {
        if (this.instance && this.instance.documentStateChanged) {
            this.instance.documentStateChanged(selection, root)
        }
    }

    onInform(type, title, content) {
        if (dialog) {
            dialog.close('ok')
        }
        dialog = document.createElement('dialog')
        ReactDOM.render(
            <DialogInform
                type={type}
                title={title}
                content={content}
                onOkClick={() => {
                    dialog.close('ok')
                }}
            />,
            dialog
        )
        document.body.appendChild(dialog)
        dialog.showModal().then(() => {
            // handle dialog result if canceled by ESC, will be "reasonCanceled" dialog =
            // null;
        })
    }

    async onShowCreateTiles() {
        let tilesSetup
        if (dialog) {
            dialog.close('ok')
        }
        dialog = document.createElement('dialog')
        ReactDOM.render(
            <DialogCreateTiles
                onCreateTiles={(setup) => {
                    tilesSetup = setup
                    dialog.close('ok')
                }}
            />,
            dialog
        )
        document.body.appendChild(dialog)
        await dialog.showModal().then(() => {
            // handle dialog result if canceled by ESC, will be "reasonCanceled" dialog =
            // null;
        })
        return tilesSetup
    }

    async onShowSetup(borderOpacity) {
        let setup
        if (dialog) {
            dialog.close('ok')
        }
        dialog = document.createElement('dialog')
        ReactDOM.render(
            <DialogSetup
                borderOpacity={borderOpacity}
                onSave={(options) => {
                    setup = options
                    dialog.close('ok')
                }}
            />,
            dialog
        )
        document.body.appendChild(dialog)
        await dialog.showModal().then(() => {
            // handle dialog result if canceled by ESC, will be "reasonCanceled" dialog =
            // null;
        })
        return setup
    }
}

module.exports = PanelController
