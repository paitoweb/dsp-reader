// const { ImageFill } = require('scenegraph');
const application = window.require('application')
const fs = window.require('uxp').storage.localFileSystem
const formats = window.require('uxp').storage.formats
const base64Arraybuffer = require('base64-arraybuffer')
module.exports = {
    logObject(object, description) {
        let output = ''
        var tag = ''
        var value
        // var value2

        if (description != null) {
            tag = description
        } else {
            tag = object ? object.constructor.name : 'Object'
        }

        for (var property in object) {
            value = object[property]

            if (value === '[object Object]') {
                output += ' ' + property + ': {\n'

                for (var property2 in value) {
                    // value2 = value[property2]
                    output += '\t' + property2 + ':' + value[property2] + '\n'
                }

                output += ' }\n'
            } else {
                output += ' ' + property + ':' + object[property] + '\n'
            }
        }

        console.log(`${tag} {\n${output}}`)
    },
    arrayBufferToBase64: async function(arrayBuffer) {
        // console.log(
        //     '--------------- array ---------------',
        //     arrayBuffer,
        //     JSON.stringify(arrayBuffer)
        // )
        let base64 = ''
        const encodings =
            'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'

        const bytes = new Uint8Array(arrayBuffer)
        const byteLength = bytes.byteLength
        const byteRemainder = byteLength % 3
        const mainLength = byteLength - byteRemainder

        let a
        let b
        let c
        let d
        let chunk

        // Main loop deals with bytes in chunks of 3
        for (let i = 0; i < mainLength; i += 3) {
            // Combine the three bytes into a single integer
            chunk = (bytes[i] << 16) | (bytes[i + 1] << 8) | bytes[i + 2]

            // Use bitmasks to extract 6-bit segments from the triplet
            a = (chunk & 16515072) >> 18 // 16515072 = (2^6 - 1) << 18
            b = (chunk & 258048) >> 12 // 258048   = (2^6 - 1) << 12
            c = (chunk & 4032) >> 6 // 4032     = (2^6 - 1) << 6
            d = chunk & 63 // 63       = 2^6 - 1

            // Convert the raw binary segments to the appropriate ASCII encoding
            base64 += encodings[a] + encodings[b] + encodings[c] + encodings[d]
        }

        // Deal with the remaining bytes and padding
        if (byteRemainder === 1) {
            chunk = bytes[mainLength]

            a = (chunk & 252) >> 2 // 252 = (2^6 - 1) << 2

            // Set the 4 least significant bits to zero
            b = (chunk & 3) << 4 // 3   = 2^2 - 1

            base64 += `${encodings[a]}${encodings[b]}==`
        } else if (byteRemainder === 2) {
            chunk = (bytes[mainLength] << 8) | bytes[mainLength + 1]

            a = (chunk & 64512) >> 10 // 64512 = (2^6 - 1) << 10
            b = (chunk & 1008) >> 4 // 1008  = (2^6 - 1) << 4

            // Set the 2 least significant bits to zero
            c = (chunk & 15) << 2 // 15    = 2^4 - 1

            base64 += `${encodings[a]}${encodings[b]}${encodings[c]}=`
        }
        return base64
        // if (done) done(base64);
    },
    /**
     * Get projecy folder function.
     */
    getProjectFolder: async function() {
        // ANCHOR getProjectFolder
        let selectedFolder
        await fs
            .getFolder()
            .then(function(fd) {
                if (!fd) {
                    // no file selected
                    return
                }
                selectedFolder = fd
            })
            .catch(function(error) {
                console.log(
                    '--------------- ERROR CATCH ---------------',
                    error
                )
                throw new Error(error)
            })
        if (selectedFolder) {
            return selectedFolder
        } else {
            throw new Error('No response found')
        }
    },
    getFileReference: async function() {
        // ANCHOR getProjectFolder
        let selectedFile
        await fs
            .getFileForOpening()
            .then(function(fl) {
                if (!fl) {
                    // no file selected
                    return
                }
                //   fl.read()
                // })
                // .then(function (file) {
                //   if (!file) {
                //     // no file selected
                //     return
                //   }
                // selectedFile = file
                // console.log('--------------- FILEEEEE ---------------', fl);
                selectedFile = fl
            })
            .catch(function(error) {
                console.log(
                    '--------------- ERROR CATCH ---------------',
                    error
                )
                throw new Error(error)
            })
        if (selectedFile) {
            return selectedFile
        } else {
            throw new Error('No response found')
        }
    },
    // getProjectFolder: async function () {
    //   // ANCHOR getProjectFolder
    //   let selectedFolder
    //   let oldProject
    //   let hasProject = false
    //   await fs.getFolder()
    //     .then(function (fd) {
    //       if (!fd) {
    //         // no file selected
    //         return
    //       }
    //       selectedFolder = fd
    //       return fd.getEntries()
    //     })
    //     .then(function (entries) {
    //       if (!entries) {
    //         return
    //       }
    //       const allFiles = entries.filter(entry => entry.isFile)
    //       hasProject = false
    //       Object.keys(allFiles).forEach((index) => {
    //         // console.log('--------------- ENTRIESSSSS ---------------', allFiles[index].name);
    //         if (allFiles[index].name === 'audora.json') {
    //           hasProject = true
    //         }
    //       })
    //       // console.log('--------------- HASS PROJECTS ---------------', hasProject);
    //       if (hasProject === true) {
    //         return selectedFolder.getEntry('audora.json')
    //       }
    //     })
    //     .then(function (entry) {
    //       if (!entry) {
    //         return
    //       }
    //       // console.log('--------------- ENTRIE READ ---------------', hasProject, entry.name, entry.toString(), JSON.stringify(entry.read()));
    //       // console.log('--------------- ENTRIE READ ---------------', entry);
    //       return entry.read()
    //     })
    //     .then(function (entry) {
    //       if (!entry) {
    //         return
    //       }
    //       // console.log('--------------- ENTRIE ---------------', hasProject, entry.name, entry.toString(), JSON.stringify(entry.read()));
    //       oldProject = Object.assign({}, JSON.parse(entry), {
    //         path: selectedFolder.nativePath
    //       })
    //     })
    //     .catch(function (error) {
    //       console.log('--------------- ERROR CATCH ---------------', error)
    //       throw new Error(error)
    //     })
    //   if (oldProject) {
    //     return {
    //       project: oldProject,
    //       folder: selectedFolder
    //     }
    //   } else if (selectedFolder) {
    //     return selectedFolder
    //   } else {
    //     throw new Error('No response found')
    //   }
    // },
    createProject: async function(fd, project) {
        let created = false
        await fd
            .createFile('audora.json')
            .then(function(entry) {
                if (!entry) {
                    return
                }
                created = true
                entry.write(JSON.stringify(project))
            })
            .catch(function(error) {
                console.log(
                    '--------------- CREATE PROJECT ERROR ---------------',
                    error
                )
                throw new Error(error)
            })
        if (created) {
            return project
        }
    },
    saveProject: async function(project, folder) {
        let saved = false
        await folder
            .createFile('audora.json', { overwrite: true })
            .then(function(entry) {
                return entry.write(JSON.stringify(project))
            })
            .then(function() {
                // console.log('--------------- SAVED ---------------', JSON.stringify(settings));
                saved = true
            })
            .catch(function(error) {
                console.log(
                    '--------------- ERROR SAVE LOCAL PROJECTS CATCH ---------------',
                    error
                )
                throw new Error(error)
            })
        if (saved) {
            return project
        }
    },
    getBasics: async function() {
        let basics
        await fs
            .getPluginFolder()
            .then(function(fd) {
                if (!fd) {
                    return
                }
                return fd.getEntry('basics.json')
            })
            .then(function(entry) {
                if (!entry) {
                    return
                }
                // console.log('--------------- ENTRIE ---------------', entry.name, entry.toString());
                return entry.read()
            })
            .then(function(entry) {
                if (!entry) {
                    return
                }
                // console.log('--------------- ENTRY TEXT ---------------');
                basics = JSON.parse(entry)
            })
            .catch(function(error) {
                console.log(
                    '--------------- ERROR GET BASICS CATCH ---------------',
                    error
                )
                throw new Error(error)
            })
        if (basics) {
            return basics
        } else {
            throw new Error('Basics file not found')
        }
    },
    /**
     * Get user settings from plugin data folder
     * @param {string} version plugin version
     */
    getLocalSettings: async function() {
        // ANCHOR getLocalSettings
        let hasSettings
        let tempFolder
        let settings
        await fs
            .getDataFolder()
            .then(function(fd) {
                if (!fd) {
                    return
                }
                tempFolder = fd
                return fd.getEntries()
            })
            .then(function(entries) {
                if (!entries) {
                    return
                }
                const allFiles = entries.filter((entry) => entry.isFile)
                hasSettings = false
                Object.keys(allFiles).forEach((index) => {
                    // console.log('--------------- ENTRIESSSSS ---------------', allFiles[index].name);
                    if (allFiles[index].name === 'settings.json') {
                        hasSettings = true
                    }
                })
                // console.log('--------------- HASS PROJECTS ---------------', hasSettings);
                if (!hasSettings) {
                    return tempFolder.createFile('settings.json')
                } else {
                    return tempFolder.getEntry('settings.json')
                }
            })
            .then(function(entry) {
                // console.log('--------------- ENTRIE ---------------', hasSettings, entry.name, entry.toString());
                if (hasSettings) {
                    return entry.read()
                } else {
                    settings = {}
                    // console.log('--------------- WRITE SETTINGS ---------------', JSON.stringify(settings))
                    entry.write(JSON.stringify(settings))
                    return JSON.stringify(settings)
                }
            })
            .then(function(entry) {
                if (!entry) {
                    return
                }
                settings = JSON.parse(entry)
            })
            .catch(function(error) {
                console.log(
                    '--------------- ERROR GET LOCAL PROJECTS CATCH ---------------',
                    error
                )
                // deferred.reject(error)
                throw new Error(error)
            })
        if (settings) {
            return settings
        } else {
            throw new Error('Settings file not found and was not created')
        }
    },
    saveLocalSettings: async function(settings) {
        let settingsSaved
        await fs
            .getDataFolder()
            .then(function(fd) {
                if (!fd) {
                    return
                }
                return fd.createFile('settings.json', { overwrite: true })
            })
            .then(function(entry) {
                if (!entry) {
                    return
                }
                return entry.write(JSON.stringify(settings))
            })
            .then(function(entry) {
                if (!entry) {
                    return
                }
                settingsSaved = settings
            })
            .catch(function(error) {
                console.log(
                    '--------------- ERROR SAVE LOCAL PROJECTS CATCH ---------------',
                    error
                )
                throw new Error(error)
            })
        if (settingsSaved) {
            return settingsSaved
        } else {
            throw new Error('Settings file not found and was not saved')
        }
    },
    createFolder: async function(folderPath, projectFolder) {
        // console.log('--------------- CREATE FOLDER ---------------', folderPath[0], folderPath, projectFolder.nativePath)
        let firstFolder
        let folderCreated
        let folderExists = false
        let self = this
        await projectFolder
            .createFolder(folderPath[0])
            .then(function(folder) {
                if (!folder) {
                    return
                }
                // console.log('--------------- createFolder - FOLDER CREATED ON CREATE FOLDER ---------------', folderPath[0], folder)
                firstFolder = folder
                folderPath.splice(0, 1)
            })
            .catch(function(error) {
                // console.log('--------------- createFolder - ERROR CREATE FOLDER CATCH ---------------', folderPath[0], error.toString())
                if (
                    error.toString().search('Folder with given name exists') >
                    -1
                ) {
                    folderExists = true
                } else {
                    throw new Error(error)
                }
            })
        if (firstFolder) {
            if (folderPath.length > 0) {
                await self
                    .createFolder(folderPath, firstFolder)
                    .then(function(fd) {
                        if (!fd) {
                            return
                        }
                        folderCreated = fd
                    })
                    .catch(function(error) {
                        // console.log('--------------- createFolder - ERROR CREATE FOLDER CATCH RECUSRSIVE ---------------', error.toString())
                        throw new Error(error)
                    })
            } else {
                folderCreated = firstFolder
            }
        } else if (folderExists) {
            await projectFolder
                .getEntry(folderPath[0])
                .then(function(folder) {
                    if (!folder) {
                        return
                    }
                    // console.log('--------------- createFolder - CREATE FOLDER INSIDE EXISTENT ---------------', folderPath[0], folder)
                    firstFolder = folder
                    folderPath.splice(0, 1)
                })
                .catch(function(err) {
                    // console.log('--------------- createFolder - ERROR GET FOLDER IN CREATE FOLDER CATCH ---------------', name, err.toString())
                    throw new Error(err)
                })
            if (folderPath.length > 0) {
                await self
                    .createFolder(folderPath, firstFolder)
                    .then(function(fd) {
                        if (!fd) {
                            return
                        }
                        folderCreated = fd
                    })
                    .catch(function(error) {
                        // console.log('--------------- createFolder - ERROR CREATE FOLDER CATCH RECUSRSIVE ---------------', error.toString())
                        throw new Error(error)
                    })
            } else {
                folderCreated = firstFolder
            }
        }
        if (folderCreated) {
            return folderCreated
        } else {
            throw new Error('No folder created')
        }
    },
    getFolderOrCreate: async function(name, projectFolder) {
        let folder
        let fileNotFound = false
        let self = this
        await projectFolder
            .getEntry(name)
            .then(function(fd) {
                if (!fd) {
                    return
                }
                // console.log('--------------- getFolderOrCreate - FOLDER CREATED ON GET FOLDER OR CREATE ---------------', name, fd)
                folder = fd
            })
            .catch(function(error) {
                // console.log('--------------- getFolderOrCreate - ERROR GET FOLDER OR CREATE CATCH ---------------', name, error.toString())
                if (error) {
                    // FIXME corrigir todos os ifs que testam texto de erro pois os textos mudam.
                    // console.log('--------------- FILE NOT FOUND ---------------');
                    fileNotFound = true
                } else {
                    throw new Error(error)
                }
            })
        if (fileNotFound) {
            await self
                .createFolder(name.split('/'), projectFolder)
                .then(function(fd) {
                    if (!fd) {
                        return
                    }
                    // console.log('--------------- getFolderOrCreate - createFolder - CRIADO ---------------', fd.name)
                    folder = fd
                })
                .catch(function(err) {
                    // console.log('--------------- getFolderOrCreate - ERROR GET FOLDER OR CREATE - CREATE FOLDER CATCH ---------------', name, err.toString())
                    throw new Error(err)
                })
        }
        if (folder) {
            return folder
        } else {
            throw new Error('No folder to return')
        }
    },
    exportComponent: async function(
        component,
        componentPathFolder,
        projectFolder
    ) {
        let hasAssets = false
        let hasFonts = false
        let hasAssetsEntry = false
        let componentsFolder
        let componentFolder
        let assetsFolder
        let exportedFiles = []
        let self = this
        await this.getFolderOrCreate(componentPathFolder, projectFolder)
            .then(function(compsFolder) {
                // console.log('--------------- A - GET COMP FOLDER ON EXPOR COMP ---------------', compsFolder.nativePath)
                if (!compsFolder) {
                    return
                }
                componentsFolder = compsFolder
            })
            .catch(function(error) {
                // console.log('--------------- ERROR CATCH GET FOLDER ON EXPORT COMP ---------------', error)
                throw new Error(error)
            })
        if (componentsFolder) {
            await self
                .getFolderOrCreate(
                    component.instanceName.split('-').join(''),
                    componentsFolder
                )
                .then(function(compFolder) {
                    if (!compFolder) {
                        return
                    }
                    // console.log('--------------- B - GET COMP FOLDER ON EXPOR COMP ---------------', compFolder.nativePath)
                    componentFolder = compFolder
                    return compFolder.getEntries()
                })
                .then(function(entries) {
                    if (!entries) {
                        return
                    }
                    const allFiles = entries.filter((entry) => entry.isFolder)
                    hasAssetsEntry = false
                    if (allFiles && allFiles.length > 0) {
                        Object.keys(allFiles).forEach((index) => {
                            // console.log('--------------- ENTRIESSSSS ---------------', allFiles[index].name, allFiles[index].isFolder);
                            if (allFiles[index].name === 'assets') {
                                hasAssetsEntry = true
                            }
                        })
                    }
                    if (component.assets && component.assets.length > 0) {
                        hasAssets = true
                    }
                    // console.log('--------------- STORAGE FONTS ---------------', component.fonts);
                    if (component.fonts && component.fonts.length > 0) {
                        hasFonts = true
                    }
                    // console.log('--------------- HASS PROJECTS ---------------', hasAssetsEntry);
                    if (!hasAssetsEntry && !hasAssets && !hasFonts) {
                        return componentFolder
                    } else if (!hasAssetsEntry && (hasAssets || hasFonts)) {
                        return componentFolder.createFolder('assets')
                    } else {
                        return componentFolder.getEntry('assets')
                    }
                })
                .then(function(fd) {
                    // console.log('--------------- FOLDER NAME ---------------', fd.name);
                    assetsFolder = fd
                    // if (hasAssets) {
                    //   await self.exportAssets(component.assets, fd)
                    //     .then((files) => {
                    //       // const nFile = lastExportedFolder.createFile(`${component.instanceName}.css`, { overwrite: true });
                    //       // self.logObject(nFile, 'LAST A');
                    //       // return nFile;
                    //       exportedFiles = exportedFiles.concat(files)
                    //       console.log('--------------- ASS ---------------', exportedFiles, files);
                    //     })
                    //     .catch(function (error) {
                    //       // console.log('--------------- EXPORT ASSETS ON EXPORT COMP ERROR CATCH ---------------', error)
                    //       throw new Error(error)
                    //     })
                    // } else {
                    // }
                    if (component.css) {
                        return componentFolder.createFile(
                            `${component.instanceName}.css`,
                            {
                                overwrite: true,
                            }
                        )
                    } else {
                        return componentFolder
                    }
                })
                .then(function(fl) {
                    if (component.css) {
                        // console.log('--------------- FILE TEXT ---------------', fl.name)
                        exportedFiles.push(fl.name)
                        fl.write(component.css)
                    }
                    if (component.html) {
                        return componentFolder.createFile(
                            `${component.instanceName}.html`,
                            { overwrite: true }
                        )
                    } else {
                        return componentFolder
                    }
                })
                .then(function(fl) {
                    if (component.html) {
                        // console.log('--------------- FILE TEXT ---------------', fl.name)
                        exportedFiles.push(fl.name)
                        fl.write(component.html)
                    }
                    if (component.jsx) {
                        return componentFolder.createFile(
                            `${component.className}.jsx`,
                            {
                                overwrite: true,
                            }
                        )
                    } else {
                        return componentFolder
                    }
                })
                .then(function(fl) {
                    if (component.jsx) {
                        // console.log('--------------- FILE TEXT ---------------', fl.name)
                        exportedFiles.push(fl.name)
                        fl.write(component.jsx)
                    }
                    if (component.reactNative) {
                        return componentFolder.createFile(
                            `${component.className}.js`,
                            {
                                overwrite: true,
                            }
                        )
                    } else {
                        return componentFolder
                    }
                })
                .then(function(fl) {
                    if (component.reactNative) {
                        // console.log('--------------- FILE TEXT ---------------', fl.name)
                        exportedFiles.push(fl.name)
                        fl.write(component.reactNative)
                    }
                    if (component.litElement) {
                        return componentFolder.createFile(
                            `${component.instanceName}.js`,
                            {
                                overwrite: true,
                            }
                        )
                    } else {
                        return componentFolder
                    }
                })
                .then(function(fl) {
                    if (component.litElement) {
                        // console.log('--------------- FILE TEXT ---------------', fl.name)
                        exportedFiles.push(fl.name)
                        fl.write(component.litElement)
                    }
                    if (component.styleJs) {
                        return componentFolder.createFile(
                            `${component.instanceName}.style.js`,
                            { overwrite: true }
                        )
                    } else {
                        return componentFolder
                    }
                })
                .then(function(fl) {
                    if (component.styleJs) {
                        // console.log('--------------- FILE TEXT ---------------', fl.name)
                        exportedFiles.push(fl.name)
                        fl.write(component.styleJs)
                    }
                    if (component.audora) {
                        return componentFolder.createFile(
                            `${component.instanceName}.audora.js`,
                            { overwrite: true }
                        )
                    } else {
                        return componentFolder
                    }
                })
                .then(function(fl) {
                    if (component.audora) {
                        // console.log('--------------- FILE TEXT ---------------', fl.name)
                        exportedFiles.push(fl.name)
                        fl.write(component.audora)
                    }
                    // return componentFolder.createFile(`${component.instanceName}.scripts.js`, { overwrite: true });
                })
                .catch(function(error) {
                    console.log(
                        '--------------- ERROR CATCH GET FOLDER ON EXPORT COMP ---------------',
                        error
                    )
                    throw new Error(error)
                })
        }
        if (hasAssets) {
            await self
                .exportAssets(component.assets, assetsFolder)
                .then((files) => {
                    // const nFile = lastExportedFolder.createFile(`${component.instanceName}.css`, { overwrite: true });
                    // self.logObject(nFile, 'LAST A');
                    // return nFile;
                    exportedFiles = exportedFiles.concat(files)
                })
                .catch(function(error) {
                    // console.log('--------------- EXPORT ASSETS ON EXPORT COMP ERROR CATCH ---------------', error)
                    throw new Error(error)
                })
        }
        if (hasFonts) {
            await self
                .exportFonts(component.fonts, assetsFolder)
                .then((files) => {
                    // const nFile = lastExportedFolder.createFile(`${component.instanceName}.css`, { overwrite: true });
                    // self.logObject(nFile, 'LAST A');
                    // return nFile;
                    exportedFiles = exportedFiles.concat(files)
                })
                .catch(function(error) {
                    // console.log('--------------- EXPORT ASSETS ON EXPORT COMP ERROR CATCH ---------------', error)
                    throw new Error(error)
                })
        }
        if (componentFolder) {
            return exportedFiles
        } else {
            throw new Error('No component folder found')
        }
    },
    exportAssets: async function(assets, folder) {
        let exported = false
        let exportedFiles = []
        // let assetsCount = 0
        let index = 0
        // console.log('--------------- FOLDER NAME B ---------------', folder.name);
        await folder
            .createFile(assets[index].fileName, { overwrite: true })
            .then((fl) => {
                if (assets[index].type === 'image') {
                    let arrayBuffer = base64Arraybuffer.decode(
                        assets[index].base64
                    )
                    return fl.write(arrayBuffer, { format: formats.binary })
                }
                // TODO implementar no futuro
                // } else if (assets[index].type === 'vector') {
                //   return fl.write(assets[index].pathData, { format: formats.utf8 })
                // }
            })
            .then(() => {
                // console.log('--------------- ASSET ---------------', assets[index].fileName)
                exportedFiles.push(assets[index].fileName)
                assets.splice(0, 1)
            })
            .catch(function(error) {
                console.log(
                    '--------------- ERROR ASSETS CATCH ---------------',
                    error
                )
                throw new Error(error)
            })
        if (assets && assets.length > 0) {
            await this.exportAssets(assets, folder)
                .then((files) => {
                    exportedFiles = exportedFiles.concat(files)
                    exported = true
                })
                .catch((error) => {
                    throw new Error(error)
                })
        } else {
            exported = true
        }

        // await Object.keys(assets).forEach((index) => {
        //   folder.createFile(assets[index].fileName, { overwrite: true })
        //     .then((fl) => {
        //       // let ImageURL = `data:image/png;base64,${assets[index].base64}`;
        //       // var block = ImageURL.split(";");
        //       // // Get the content type
        //       // var contentType = block[0].split(":")[1];// In this case "image/gif"
        //       // // get the real base64 content of the file
        //       // var realData = block[1].split(",")[1];// In this case "iVBORw0KGg...."

        //       // // Convert to blob
        //       // var blob = this.b64toBlob(realData, contentType);

        //       // deferred.resolve(fl.write(blob, { format: formats.blob }));
        //       // if (assets[index].fileName.search('Hover') > -1) {
        //       //     console.log('--------------- BASE64 ---------------', assets[index].fileName, assets[index].base64);
        //       // }
        //       let arrayBuffer = base64Arraybuffer.decode(assets[index].base64)
        //       // this.logObject(arrayBuffer, 'array');
        //       return fl.write(arrayBuffer, { format: formats.binary })
        //       // deferred.resolve(fl.write(arrayBuffer, { format: formats.binary }));
        //       // deferred.resolve(fl.write(`data:image/png;base64,${assets[index].base64}`, { format: formats.binary }));
        //       // deferred.resolve(fl.write(new Uint8Array(`data:image/png;base64,${assets[index].base64}`), { format: formats.binary }));

        //       // console.log('--------------- NODE ---------------', JSON.stringify(assets[index]));
        //       // let node = new Rectangle();
        //       // node.name = assets[index].name;
        //       // node.visible = assets[index].visible;
        //       // node.width = assets[index].width;
        //       // node.height = assets[index].height;
        //       // node.x = assets[index].x;
        //       // node.y = assets[index].y;
        //       // node.opacity = assets[index].opacity;
        //       // const imageFill = new ImageFill(`data:image/png;base64,${assets[index].base64}`);
        //       // node.fill = imageFill;
        //       // node.fillEnabled = true;
        //       // const renditions = [{
        //       //     node: node,
        //       //     outputFile: fl,
        //       //     type: application.RenditionType.PNG,
        //       //     scale: 2
        //       // }];

        //       // application.createRenditions(renditions)
        //       //     .then(results => {
        //       //         deferred.resolve(results.outputFile);
        //       //     })
        //       //     .catch(error => {
        //       //         console.log(error);
        //       //         deferred.resolve();
        //       //     })
        //     })
        //     .then((fl) => {
        //       console.log('--------------- ASSET ---------------', assets[index].fileName)
        //       assetsCount++
        //       if (assetsCount === assets.length) {
        //         exported = true
        //       }
        //     })
        //     .catch(function (error) {
        //       console.log('--------------- ERROR CATCH ---------------', error)
        //       throw new Error(error)
        //     })
        // })
        // console.log('--------------- exportedFiles ---------------', exportedFiles);
        if (exported) {
            return exportedFiles
        } else {
            throw new Error('Assets not exported')
        }
    },
    exportFonts: async function(fonts, folder) {
        let exported = false
        let exportedFiles = []
        // let fontsCount = 0
        let index = 0
        // console.log('--------------- FOLDER NAME B ---------------', folder.name);
        await fonts[index].file
            .copyTo(folder, { overwrite: true })
            // await folder.createFile(fonts[index].fileName, { overwrite: true })
            .then((entry) => {
                // let arrayBuffer = base64Arraybuffer.decode(fonts[index].base64)
                // return fl.write(fonts[index].file, { format: formats.binary })

                // console.log('--------------- ffffff ---------------', fl.name, fl.nativePath);
                // return folder.renameEntry(entry, fonts[index].fileName, {
                //     overwrite: true,
                // })
                exportedFiles.push(fonts[index].fileName)
                fonts.splice(0, 1)
            })
            // .then(() => {
            //     // console.log('--------------- ASSET ---------------', fonts[index].fileName)
            //     exportedFiles.push(fonts[index].fileName)
            //     fonts.splice(0, 1)
            // })
            .catch(function(error) {
                console.log(
                    '--------------- ERROR FONT CATCH ---------------',
                    error
                )
                throw new Error(error)
            })
        if (fonts && fonts.length > 0) {
            await this.exportFonts(fonts, folder)
                .then((files) => {
                    exportedFiles = exportedFiles.concat(files)
                    exported = true
                })
                .catch((error) => {
                    throw new Error(error)
                })
        } else {
            exported = true
        }
        if (exported) {
            return exportedFiles
        } else {
            throw new Error('Assets not exported')
        }
    },
    saveTempImage: async function(node, fileName) {
        let renditionBase64
        if (node) {
            // Necessário para que não fique uma sombra arbitrária na imagem criada.
            // Imagens não podem ser alteradas em sua composição, apenas através de elementos externos agrupados
            // let strokeEnabled;
            // if (node.fill && 'fillEnabled' in node && node.fill instanceof ImageFill &&
            // 'strokeEnabled' in node && node.strokeEnabled === true && node.type !== 'Line') {
            //   strokeEnabled = node.strokeEnabled
            //   node.strokeEnabled = false
            // }
            let renditions
            let renditionEntry
            let fileByteArray
            const self = this
            // fs.getDataFolder()
            await fs
                .getTemporaryFolder()
                .then(function(fd) {
                    return fd.createFile(fileName, { overwrite: true })
                })
                .then(function(entry) {
                    // console.log('--------------- ENTRY ---------------', entry.name);
                    renditionEntry = entry
                    renditions = [
                        {
                            node: node,
                            outputFile: entry,
                            type: application.RenditionType.PNG,
                            scale: 2,
                        },
                    ]
                })
                .catch(function(error) {
                    console.log(
                        '--------------- ERROR CATCH SAVE TEMP IMAGE - GET TEMP FOLDER ---------------',
                        error
                    )
                    throw new Error(error)
                })
            await application
                .createRenditions(renditions)
                .then(() => {
                    return renditionEntry.read({ format: formats.binary })
                })
                .then((file) => {
                    // self.logObject(results, '======== RESULTS ======');
                    // console.log('--------------- TEMP IMG SAVED ---------------', entry.name, fileName);
                    fileByteArray = new Uint8Array(file)
                })
                .catch((error) => {
                    console.log(
                        '--------------- ERROR CATCH SAVE TEMP IMAGE - CREATE RENDITIONS ---------------',
                        error
                    )
                    throw new Error(error)
                })
            await self
                .arrayBufferToBase64(fileByteArray)
                .then((base64) => {
                    renditionBase64 = base64
                })
                .catch((error) => {
                    console.log(
                        '--------------- ERROR CATCH SAVE TEMP IMAGE - ARRAY BUFFER TO BASE64 ---------------',
                        error
                    )
                    throw new Error(error)
                })
            // self.arrayBufferToBase64(fileByteArray, (base64) => {
            //     // console.log('--------------- base64 ---------------', base64);
            //     if (done) {
            //         done(base64);
            //     }
            // });
            // if (strokeEnabled) {
            //   node.strokeEnabled = strokeEnabled
            // }
        }
        if (renditionBase64) {
            return renditionBase64
        } else {
            throw new Error('Temp Image not saved')
        }
    },
}
