const formats = window.require('uxp').storage.formats
// const _utils = require('./utils')
// const _conversor = require('./conversor')
module.exports = {
    // ANCHOR publishComponent
    publishComponent: async function(
        server,
        app,
        bucket,
        path,
        coded,
        component,
        assets,
        fonts
    ) {
        console.log(
            '--------------- PUB: ENTROU ---------------',
            server,
            app,
            bucket,
            path
        )
        // console.log('coded', coded)
        let urls = {}
        let publishError
        let publishedFiles = []
        let filteredAssets = []
        Object.keys(assets).forEach((index) => {
            if (assets[index].extension !== 'svg') {
                filteredAssets.push(assets[index])
            }
        })
        // Object.keys(fonts).forEach((index) => {
        //     filteredAssets.push(fonts[index])
        // })
        if (filteredAssets.length > 0) {
            await this.publishAssets(
                server,
                app,
                bucket,
                path,
                coded.instanceName,
                filteredAssets
            )
                .then((files) => {
                    // const nFile = lastExportedFolder.createFile(`${component.instanceName}.css`, { overwrite: true });
                    // self.logObject(nFile, 'LAST A');
                    // return nFile;
                    publishedFiles = publishedFiles.concat(files)
                    console.log(
                        '--------------- PUB: FINALIZOU ASSETS ---------------'
                    )
                })
                .catch(function(error) {
                    // console.log('--------------- EXPORT ASSETS ON EXPORT COMP ERROR CATCH ---------------', error)
                    throw new Error(error)
                })
        }
        if (fonts && fonts.length > 0) {
            await this.publishFonts(
                server,
                app,
                bucket,
                path,
                coded.instanceName,
                fonts
            )
                .then((files) => {
                    // const nFile = lastExportedFolder.createFile(`${component.instanceName}.css`, { overwrite: true });
                    // self.logObject(nFile, 'LAST A');
                    // return nFile;
                    publishedFiles = publishedFiles.concat(files)
                    console.log(
                        '--------------- PUB: FINALIZOU FONTS ---------------'
                    )
                })
                .catch(function(error) {
                    // console.log('--------------- EXPORT ASSETS ON EXPORT COMP ERROR CATCH ---------------', error)
                    throw new Error(error)
                })
        }
        let json = {
            app: app,
            bucket: bucket,
            name: `${path}/page/${coded.instanceName}/data.json`,
            type: 'application/json',
            body: JSON.stringify(component),
            signedUrl: false,
            original: false,
        }
        await fetch(server, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json; charset=utf-8',
                'Cache-Control': 'no-cahce',
            },
            body: JSON.stringify(json),
            // body: html,
        })
            .then(function(req) {
                return req.json()
            })
            .then(function(respJson) {
                publishedFiles.push(respJson)
                console.log(
                    '--------------- PUB: FINALIZOU DATA.JSON ---------------'
                )
            })
            .catch(function(error) {
                console.log(
                    '--------------- ERROR CONN CATCH ---------------',
                    error
                )
                publishError = error
                throw new Error(error)
            })
        let index = {
            app: app,
            bucket: bucket,
            name: `${path}/index.html`,
            type: 'text/html',
            body: coded.index,
            signedUrl: false,
            original: false,
        }
        await fetch(server, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json; charset=utf-8',
                'Cache-Control': 'no-cahce',
            },
            body: JSON.stringify(index),
            // body: html,
        })
            .then(function(req) {
                return req.json()
            })
            .then(function(respJson) {
                publishedFiles.push(respJson)
                urls.index = respJson.body.file.fullPath
            })
            .catch(function(error) {
                console.log(
                    '--------------- ERROR CONN CATCH ---------------',
                    error
                )
                publishError = error
                throw new Error(error)
            })
        let html = {
            app: app,
            bucket: bucket,
            name: `${path}/page/${coded.pageName}.html`,
            type: 'text/html',
            body: coded.html,
            signedUrl: false,
            original: false,
        }
        await fetch(server, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json; charset=utf-8',
                'Cache-Control': 'no-cahce',
            },
            body: JSON.stringify(html),
            // body: html,
        })
            .then(function(req) {
                return req.json()
            })
            .then(function(respJson) {
                publishedFiles.push(respJson)
                urls.page = respJson.body.file.fullPath
            })
            .catch(function(error) {
                console.log(
                    '--------------- ERROR CONN CATCH ---------------',
                    error
                )
                publishError = error
                throw new Error(error)
            })

        let wc = {
            app: app,
            bucket: bucket,
            name: `${path}/page/${coded.instanceName}.wc`,
            type: 'text/html',
            body: coded.webComponent,
            signedUrl: false,
            original: false,
        }
        await fetch(server, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json; charset=utf-8',
                'Cache-Control': 'no-cahce',
            },
            body: JSON.stringify(wc),
            // body: wc,
        })
            .then(function(req) {
                return req.json()
            })
            .then(function(respJson) {
                publishedFiles.push(respJson)
            })
            .catch(function(error) {
                console.log(
                    '--------------- ERROR CONN CATCH ---------------',
                    error
                )
                publishError = error
                throw new Error(error)
            })
        let css = {
            app: app,
            bucket: bucket,
            name: `${path}/page/${coded.instanceName}/${coded.instanceName}.css`,
            type: 'text/css',
            body: coded.css,
            signedUrl: false,
            original: false,
        }
        await fetch(server, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json; charset=utf-8',
                'Cache-Control': 'no-cahce',
            },
            body: JSON.stringify(css),
            // body: css,
        })
            .then(function(req) {
                return req.json()
            })
            .then(function(respJson) {
                publishedFiles.push(respJson)
            })
            .catch(function(error) {
                console.log(
                    '--------------- ERROR CONN CATCH ---------------',
                    error
                )
                publishError = error
                throw new Error(error)
            })

        let cssComponent = {
            app: app,
            bucket: bucket,
            name: `${path}/page/${coded.instanceName}/cssComponent.json`,
            type: 'application/json',
            body: JSON.stringify(coded.cssComponent),
            signedUrl: false,
            original: false,
        }
        await fetch(server, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json; charset=utf-8',
                'Cache-Control': 'no-cahce',
            },
            body: JSON.stringify(cssComponent),
            // body: css,
        })
            .then(function(req) {
                return req.json()
            })
            .then(function(respJson) {
                publishedFiles.push(respJson)
            })
            .catch(function(error) {
                console.log(
                    '--------------- ERROR CONN CATCH ---------------',
                    error
                )
                publishError = error
                throw new Error(error)
            })
        delete coded.cssComponent
        // delete coded.assets
        let codedReqBody = {
            app: app,
            bucket: bucket,
            name: `${path}/page/${coded.instanceName}/coded.json`,
            type: 'application/json',
            body: JSON.stringify(coded),
            signedUrl: false,
            original: false,
        }
        await fetch(server, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json; charset=utf-8',
                'Cache-Control': 'no-cahce',
            },
            body: JSON.stringify(codedReqBody),
            // body: css,
        })
            .then(function(req) {
                return req.json()
            })
            .then(function(respJson) {
                publishedFiles.push(respJson)
            })
            .catch(function(error) {
                console.log(
                    '--------------- ERROR CONN CATCH ---------------',
                    error
                )
                publishError = error
                throw new Error(error)
            })

        // console.log('--------------- RESPONSES ---------------', publishedFiles)
        if (urls && !publishError) {
            return { urls: urls, publishedFiles: publishedFiles }
        } else {
            throw new Error('No component url found')
        }
    },
    // ANCHOR publishFonts
    publishFonts: async function(
        server,
        app,
        bucket,
        path,
        instanceName,
        fonts
    ) {
        let exported = false
        let publishError
        let publishedFiles = []
        // let preSignedUrl = ''
        let index = 0
        console.log(
            '--------------- asset font ---------------',
            fonts[index].extension,
            fonts[index].file.name
        )
        let fontData = await fonts[index].file.read({
            format: formats.binary,
        })
        let fileByteArray = new Uint8Array(fontData)
        const bytes = new Uint8Array(fileByteArray)
        // eslint-disable-next-line no-undef
        let fontBuffer = new Buffer(bytes)
        // let base64 = await _storage.arrayBufferToBase64(fileByteArray)
        // console.log(
        //     '--------------- bbbbbb64 ---------------',
        //     `data:font/${assets[index].extension};charset=utf-8;base64,${base64}`
        // )
        let font = {
            app: app,
            bucket: bucket,
            name: `${path}/page/${instanceName}/assets/${fonts[index].fileName}`,
            type: `font/${fonts[index].extension}`,
            // body: `data:font/${assets[index].extension};charset=utf-8;base64,${base64}`,
            body: fontBuffer,
            signedUrl: false,
            original: false,
        }
        await fetch(server, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json; charset=utf-8',
                'Cache-Control': 'no-cahce',
            },
            body: JSON.stringify(font),
            // body: html,
        })
            .then(function(req) {
                return req.json()
            })
            .then(function(respJson) {
                if (respJson.message) {
                    console.log(
                        '--------------- publishing message ---------------',
                        respJson.message
                    )
                }
                publishedFiles.push(respJson)
                fonts.splice(0, 1)
            })
            .catch(function(error) {
                console.log(
                    '--------------- ERROR CONN CATCH ---------------',
                    error
                )
                publishError = error
                throw new Error(error)
            })
        // let url = `https://gynukabbmk.execute-api.us-east-1.amazonaws.com/Prod/fileSignedUrl?app=${app}&file=${path}/page/${instanceName}/assets/${fonts[index].fileName}`
        // console.log(
        //     '--------------- publishing ---------------',
        //     fonts[index].fileName,
        //     url
        // )
        // preSignedUrl = await this.xhr(url)
        // await this.uploadToS3(
        //     preSignedUrl,
        //     `font/${fonts[index].extension}`,
        //     fontBuffer
        // )
        //     .then((resp) => {
        //         console.log(
        //             '--------------- resp on upload to s3 ---------------',
        //             resp
        //         )
        //     })
        //     .catch(function(error) {
        //         console.log(
        //             '--------------- ERROR CONN CATCH ---------------',
        //             error
        //         )
        //         publishError = error
        //         throw new Error(error)
        //     })
        // fonts.splice(0, 1)
        // await fetch(url, {
        //     method: 'GET',
        //     headers: {
        //         'Content-Type': 'application/json; charset=utf-8',
        //         'Cache-Control': 'no-cahce',
        //     },
        // })
        //     .then(function(req) {
        //         console.log('--------------- REQ ---------------', req)
        //         // return req.json()
        //         return req
        //     })
        //     .then(function(respJson) {
        //         console.log(
        //             '--------------- publishing FOOONT message ---------------',
        //             respJson
        //         )
        //         if (respJson.message) {
        //             console.log(
        //                 '--------------- publishing FOOONT message ---------------',
        //                 respJson.message
        //             )
        //         }
        //         publishedFiles.push(respJson)
        //         // preSignedUrl = req.url
        //         fonts.splice(0, 1)
        //     })
        //     .catch(function(error) {
        //         console.log(
        //             '--------------- ERROR CONN CATCH ---------------',
        //             error
        //         )
        //         publishError = error
        //         throw new Error(error)
        //     })
        // console.log(
        //     '--------------- preSignedUrl ---------------',
        //     preSignedUrl
        // )
        if (fonts && fonts.length > 0) {
            await this.publishFonts(
                server,
                app,
                bucket,
                path,
                instanceName,
                fonts
            )
                .then((files) => {
                    publishedFiles = publishedFiles.concat(files)
                    exported = true
                })
                .catch((error) => {
                    publishError = error
                    throw new Error(error)
                })
        } else {
            exported = true
        }
        if (exported && !publishError) {
            return publishedFiles
        } else {
            throw new Error('Fonts not published')
        }
    },
    // ANCHOR publishAssets
    publishAssets: async function(
        server,
        app,
        bucket,
        path,
        instanceName,
        assets
    ) {
        console.log(
            '--------------- PUB ASSETS: ENTROU ---------------',
            assets.length
        )
        let exported = false
        let publishError
        let publishedFiles = []
        let index = 0
        // console.log('--------------- asset ---------------', assets[index])
        let asset
        if (assets[index].type && assets[index].type === 'image') {
            // console.log(
            //     '--------------- asset image ---------------',
            //     assets[index].extension
            // )
            asset = {
                app: app,
                bucket: bucket,
                name: `${path}/page/${instanceName}/assets/${assets[index].fileName}`,
                type: `image/${assets[index].extension}`,
                body: assets[index].base64,
                signedUrl: false,
                original: false,
            }
        }
        console.log(
            '--------------- publishing ---------------',
            assets[index].fileName,
            assets[index].extension
        )
        await fetch(server, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json; charset=utf-8',
                'Cache-Control': 'no-cahce',
            },
            body: JSON.stringify(asset),
            // body: html,
        })
            .then(function(req) {
                // console.log(
                //     '--------------- PUB ASSETS: REQ ---------------',
                //     req
                // )
                return req.json()
            })
            .then(function(respJson) {
                // console.log(
                //     '--------------- PUB ASSETS: RESPJSON ---------------',
                //     respJson,
                //     assets.length
                // )
                if (respJson.message) {
                    console.log(
                        '--------------- publishing message ---------------',
                        respJson.message
                    )
                }
                publishedFiles.push(respJson)
                assets.splice(0, 1)
            })
            .catch(function(error) {
                console.log(
                    '--------------- ERROR CONN CATCH ---------------',
                    error
                )
                publishError = error
                throw new Error(error)
            })
        if (assets && assets.length > 0) {
            await this.publishAssets(
                server,
                app,
                bucket,
                path,
                instanceName,
                assets
            )
                .then((files) => {
                    publishedFiles = publishedFiles.concat(files)
                    exported = true
                })
                .catch((error) => {
                    publishError = error
                    throw new Error(error)
                })
        } else {
            exported = true
        }
        if (exported && !publishError) {
            return publishedFiles
        } else {
            throw new Error('Assets not published')
        }
    },
    // ANCHOR publishRouter
    publishRouter: async function(server, app, bucket, path, router) {
        console.log('router', router)
        let url
        let publishError
        let publishedFiles = []

        let json = {
            app: app,
            bucket: bucket,
            name: `${path}/router.json`,
            type: 'application/json',
            body: JSON.stringify(router),
            signedUrl: false,
            original: false,
        }
        await fetch(server, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json; charset=utf-8',
                'Cache-Control': 'no-cahce',
            },
            body: JSON.stringify(json),
            // body: html,
        })
            .then(function(req) {
                return req.json()
            })
            .then(function(respJson) {
                publishedFiles.push(respJson)
                url = respJson.body.file.fullPath
            })
            .catch(function(error) {
                console.log(
                    '--------------- ERROR CONN CATCH ---------------',
                    error
                )
                publishError = error
                throw new Error(error)
            })

        // console.log('--------------- RESPONSES ---------------', publishedFiles)
        if (url && !publishError) {
            return { url: url, publishedFiles: publishedFiles }
        } else {
            throw new Error('No router url found')
        }
    },
    // ANCHOR xhr
    xhr(url) {
        return new Promise((resolve, reject) => {
            const req = new XMLHttpRequest()
            req.onload = () => {
                if (req.status === 200) {
                    try {
                        // const arr = new Uint8Array(req.response)
                        resolve(req.response)
                    } catch (err) {
                        reject(
                            'Couldnt parse response. ${err.message}, ${req.response}'
                        )
                    }
                } else {
                    reject('Request had an error: ${req.status}')
                }
            }
            req.onerror = reject
            req.onabort = reject
            req.open('GET', url, true)
            // req.responseType = 'arraybuffer'
            req.send()
        })
    },
}
