/* eslint-disable require-atomic-updates */
const fs = window.require('uxp').storage.localFileSystem
const formats = window.require('uxp').storage.formats
const { Storage, Pulse, Utils } = require('../../components/pulse-xd')
const marked = require('marked');
const hljs = require('highlight.js');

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
    logTreeStructure(comp, tab) {
        if (!tab) {
            tab = '------'
        }
        console.log(
            `${tab}-------- [`,
            comp.layerOrderPath,
            ']-[',
            comp.name,
            ']'
        )
        console.log(`${tab}------|-`, comp.elemPath)
        console.log(`${tab}------|-`, comp.guid)
        console.log(`${tab}------|-`, comp.instanceName)
        console.log(`${tab}------|-`, comp.originalInstanceName)
        // console.log(`${tab}------|-`, comp.layerOrderPath)
        console.log(` `)
        if (comp.children && comp.children.length > 0) {
            tab = `${tab}------`
            Object.keys(comp.children).forEach((index) => {
                this.logTreeStructure(comp.children[index], tab)
            })
        }
    },
    awaiter: async function (time) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve()
            }, time);
        })
    },
    // prepareToMarkdown(text) {
    //     text = text.replace(/\r\n/gi, ' <br /> ')
    //     return text
    // },
    // getCodeSentences(text) {
    //     let resp
    //     let src = text.split('<pre><code>')
    //     console.log('+++++++++++ ALL ALL ALL +++++++++++', text.split('\n'));
    //     let sentences = []
    //     Object.keys(src).forEach((index) => {
    //         // console.log('+++++++++++ AAA +++++++++++', src[index]);
    //         if (src[index].search('</code></pre>') > -1) {
    //             let codeSentences = src[index].split('</code></pre>')
    //             let code = codeSentences[0]
    //             // console.log('+++++++++++ B +++++++++++', code);
    //             code = code.replace(/\n/g, ' <br /> ')
    //             // console.log('+++++++++++ C +++++++++++', code);
    //             sentences.push(`<div class="code-content">${code}</div>`)
    //             sentences.push(codeSentences[1])
    //         } else {
    //             sentences.push(src[index])
    //         }
    //     })
    //     resp = sentences.join('')

    //     src = resp.split('<code>')
    //     Object.keys(src).forEach((index) => {
    //         // console.log('+++++++++++ AAA +++++++++++', src[index]);
    //         if (src[index].search('</code>') > -1) {
    //             let codeSentences = src[index].split('</code>')
    //             let code = codeSentences[0]
    //             sentences.push(`<span class="code-content-inline">${code}</span>`)
    //             sentences.push(codeSentences[1])
    //         } else {
    //             sentences.push(src[index])
    //         }
    //     })

    //     resp = sentences.join('')

    //     resp = resp.replace(/strong/g, 'b')
    //     // resp = resp.replace(/id="code"/g, `class="code-inline"`)

    //     return resp
    // },
    toMarkdown(text) {
        // let htmlDescription = converter.makeHtml(this.props.description)
        // let prepared = _utils.prepareToMarkdown(this.props.description)
        // console.log('+++++++++++ htmlDescription +++++++++++', prepared);
        // let htmlDescription = marked(prepared)
        // const renderer = {
        //     text(src) {
        //         return src.replace(/\~/, '$sub');
        //     }
        // };
        // marked.use({ renderer })

        marked.setOptions({
            highlight: function (code) {
                return hljs.highlightAuto(code).value;
            }
        });

        let parsed = text.replace(/~~/g, 'ssttrr')
        // console.log('+++++++++++ PARSED A +++++++++++', parsed);
        parsed = parsed.replace(/~/g, 'ssuubb')
        let html = marked(parsed)
        // console.log('+++++++++++ html +++++++++++', html);

        let markdownHtml = this.getCodeSentences(html)
        // markdownHtml = markdownHtml.replace(/<span class="xml">/g, '<span class="javascript">')
        // console.log('+++++++++++ markdownHtml +++++++++++', markdownHtml);
        return markdownHtml
    },
    getCodeSentences(text) {
        let resp
        let src = text.split('\n')
        // let srcAfter
        // console.log('+++++++++++ ALL ALL ALL +++++++++++', text.split('\n'));

        let preCode = false
        let preCodeCodePre = false
        let olCount = 0
        let footnotes
        let footnotesCount = 0
        Object.keys(src).forEach((index) => {
            let line = src[index]
            // console.log('+++++++++++ LINE INIT +++++++++++', line);

            /** REPLACEMENTS */

            line = line.replace(/strong/g, 'b')
            line = line.replace(/\(c\)/gi, '©')
            line = line.replace(/\(r\)/gi, '®')
            line = line.replace(/\(tm\)/gi, '™')
            line = line.replace(/\(p\)/gi, '§')
            line = line.replace(/\+-/gi, '±')


            /** FOOTNOTE (precisa ser executado antes do SUPERSCRIPT) */

            if (line.search(/\[\^/) > -1 || line.search(/\^\[/) > -1) {

                let fn = false
                if (line.search(/]:/) > -1) {
                    fn = true
                }

                let inline = false
                if (line.search(/\^\[/) > -1) {
                    inline = true
                }
                // if (fn === true || inline === true) {
                //     if (!srcAfter) {
                //         srcAfter = ['<hr />']
                //     }
                // }
                let text = ''
                // let srcAfterLineText
                let sentences
                if (inline === false) {
                    sentences = line.split('[^')
                } else {
                    sentences = line.split('^[')
                }
                let name
                let label
                if (fn === false) {
                    name = sentences[1].split(']')[0]
                    if (inline === true) {
                        label = name
                    }
                } else {
                    name = sentences[1].split(']:')[0]
                    label = sentences[1].split(']:')[1].split('</p')[0]
                }


                name = Utils.stripChar(name)
                let fnref = ''

                // if (fn === false) {
                if (footnotes && name && footnotes[name]) {
                    if (fn === false) {
                        fnref = ` id="#fnref${footnotes[name].index}:${footnotes[name].refsCount}"`
                        footnotes[name].refsCount = footnotes[name].refsCount + 1
                    }
                    footnotes[name].label = label

                } else if (name) {
                    if (!footnotes) {
                        footnotes = {}
                    }
                    footnotesCount++
                    fnref = ` id="#fnref${footnotesCount}"`
                    footnotes[name] = {
                        name: name,
                        label: label,
                        index: footnotesCount,
                        refsCount: 1
                    }
                }

                if (fn === false) {
                    text = sentences[0].split('p>')[1]
                    // text += `<div${fnref} class="code-sup"><a href="#fn${footnotes[name].index}">[${footnotes[name].index}]</a></div>`
                    text += `<div${fnref} class="code-sup code-footnote">[${footnotes[name].index}]</div>`
                    let subSentences = sentences[1].split(']')
                    text += subSentences[1].split('</p')[0]

                    // if (inline === true) {
                    //     let nfrefs = ''

                    //     srcAfterLineText = `<p id="fn${footnotes[name].index}">${footnotes[name].index}. ${label} ${nfrefs}</p>`
                    // }

                }

                // } else if (footnotes && name && footnotes[name]) {

                //     console.log('+++++++++++ E +++++++++++');

                //     let nfrefs = ''
                //     let fnlabel = ''

                //     if (footnotes[name].label) {
                //         fnlabel = footnotes[name].label
                //     } else {
                //         fnlabel = sentences[1].split(']:')[1].split('</p')[0]
                //     }

                //     srcAfterLineText = `<p id="fn${footnotes[name].index}">${footnotes[name].index}. ${fnlabel} ${nfrefs}</p>`
                // }

                // if (srcAfterLineText) {
                //     srcAfter.push(srcAfterLineText)
                // }
                line = text
            }


            /** CODE */

            if (line.search('<pre><code') > -1 && line.search('</code></pre>') > -1) {
                preCodeCodePre = true
            } else if (line.search('<pre><code') > -1) {
                preCode = true
            }

            line = line.replace(/<pre><code class="/g, '<div class="code-content code-content-black ')
            line = line.replace(/<pre><code class='/g, '<div class="code-content code-content-black ')
            line = line.replace(/<pre><code/g, '<div class="code-content code-content-black"')
            if (!preCodeCodePre && line.search('</code></pre>') > -1) {
                preCode = false
            }
            line = line.replace(/<\/code><\/pre>/g, '</div>')
            line = line.replace(/<code>/g, '<span class="code-content-inline">')
            line = line.replace(/<\/code>/g, '</span>')

            if (preCode === true) {
                // console.log('+++++++++++ ADD BR +++++++++++', line);

                // line = line.replace(/var /g, '<span class="code-content-green">var </span>')
                // line = line.replace(/import /g, '<span class="code-content-green">import </span>')
                // line = line.replace(/export /g, '<span class="code-content-green">export </span>')
                // line = line.replace(/default /g, '<span class="code-content-green">default </span>')
                // line = line.replace(/from /g, '<span class="code-content-green">from </span>')
                // line = line.replace(/function/g, '<span class="code-content-green">function</span>')
                // line = line.replace(/return/g, '<span class="code-content-green">return</span>')
                // line = line.replace(/console/g, '<span class="code-content-blue">console</span>')
                // line = line.replace(/Button/g, '<span class="code-content-blue">Button</span>')
                // line = line.replace(/React/g, '<span class="code-content-blue">React</span>')
                // line = line.replace(/appearance/g, '<span class="code-content-orange">appearance</span>')
                // line = line.replace(/react/g, '<span class="code-content-cyan">react</span>')
                // line = line.replace(/@atlaskit\/button/g, '<span class="code-content-cyan">@atlaskit/button</span>')
                // line = line.replace(/primary/g, '<span class="code-content-cyan">primary</span>')

                if (line.substr(0, 1) === ' ') {
                    // line = line.replace(/^\s/g, '\u00A0')
                    // line = line.replace(/^\s/g, '<span class="code-content-transparent">•••</span>')
                    // line = line.replace(/^\s+/g, '&nbsp;')
                    let initSpace = true
                    let afterSpacesIndex = 0
                    let textSpace = ''
                    Object.keys(line).forEach((i) => {
                        if (initSpace === true && line.substr(i, 1) === ' ') {
                            textSpace += '-'
                        } else {
                            // line[i] = `</span>${line[i]}`
                            if (initSpace === true) {
                                afterSpacesIndex = i
                                initSpace = false
                            }
                        }
                    })

                    line = `<span class="code-content-transparent">${textSpace}</span>${line.substr(afterSpacesIndex, line.length - 1)}`
                    // line = `_TRANSP${textSpace}TRANSP_${line.substr(afterSpacesIndex, line.length - 1)}`
                    // line = hljs.highlightAuto(line).value
                }
                // console.log('+++++++++++ LINE +++++++++++', line);

                // line = hljs.highlightAuto(line).value
                // console.log('+++++++++++ LINE CODE A +++++++++++', hljs.highlightAuto(line).value);
                // console.log('+++++++++++ LINE CODE C +++++++++++', hljs.highlightAuto(line).value.replace(/&#(\d+);/g, function (match, dec) {
                //     return String.fromCharCode(dec);
                // }));
                // line = line.replace(/&#(\d+);/g, function (match, dec) {
                //     return String.fromCharCode(dec);
                // });
                // console.log('+++++++++++ LINE CODE B +++++++++++', line);

                // let parsed = line.replace(/&quot;/g, '"')
                // parsed = parsed.replace(/&amp;/g, '&')
                // parsed = parsed.replace(/&lt;/g, '<')
                // parsed = parsed.replace(/&gt;/g, '>')
                // parsed = parsed.replace(/&circ;/g, '^')
                // parsed = parsed.replace(/&tilde;/g, '~')
                // console.log('+++++++++++ LINE RETORNO TEXTO +++++++++++', parsed);
                // line = hljs.highlightAuto(parsed).value

                // line = line.replace(/_TRANSP/g, '<span class="code-content-transparent">')
                // line = line.replace(/TRANSP_/g, '</span>')

                if (line.substr(0, 3) !== '<li' && line.substr(0, 3) !== '<ol') {
                    line = `${line} <br />`
                }

            }
            // console.log('+++++++++++ LAST CHAR +++++++++++', line[line.length - 1]);
            // if (line[line.length - 1] !== '>') {
            // if (line.substr(0, 3) !== '<li' && line.substr(0, 3) !== '<ol') {
            //     line = `${line} <br />`
            // }
            // }

            // if (preCodeCodePre === true && line.search('</code></pre>') > -1) {
            //     preCodeCodePre = false
            // }
            if (preCodeCodePre === true) {
                preCodeCodePre = false
            }

            /** SUPERSCRIPT */

            if (line.search(/\^/) > -1) {
                let subText = ''
                let subSentences = line.split('^')
                if (subSentences.length > 2) {
                    let subCount = 0
                    if (line.substr(0, 1) === '^') {
                        subText += '<div class="code-sup">'
                        subCount++
                    }
                    Object.keys(subSentences).forEach((i) => {
                        subText += subSentences[i]
                        if (subCount % 2 === 0 && i < subSentences.length - 1) {
                            subText += '<div class="code-sup">'
                        } else {
                            subText += '</div>'
                        }
                        subCount++
                    })
                    line = subText
                }
            }

            /** SUBSCRIPT */

            if (line.search('ssuubb') > -1) {
                let subText = ''
                let subSentences = line.split('ssuubb')
                if (subSentences.length > 2) {
                    let subCount = 0
                    if (line.substr(0, 6) === 'ssuubb') {
                        subText += '<span class="code-sub">'
                        subCount++
                    }
                    Object.keys(subSentences).forEach((i) => {
                        subText += subSentences[i]
                        if (subCount % 2 === 0 && i < subSentences.length - 1) {
                            subText += '<span class="code-sub">'
                        } else {
                            subText += '</span>'
                        }
                        subCount++
                    })
                    line = subText
                }
            }

            /** INSERTED TEXT */

            if (line.search(/\+\+/) > -1) {
                let subText = ''
                let subSentences = line.split('++')
                if (subSentences.length > 2) {
                    let subCount = 0
                    if (line.substr(0, 2) === '++') {
                        subText += '<span class="code-inserted">'
                        subCount++
                    }
                    Object.keys(subSentences).forEach((i) => {
                        subText += subSentences[i]
                        if (subCount % 2 === 0 && i < subSentences.length - 1) {
                            subText += '<span class="code-inserted">'
                        } else {
                            subText += '</span>'
                        }
                        subCount++
                    })
                    line = subText
                }
            }

            /** MARKED TEXT */

            if (line.search(/==/) > -1) {
                let subText = ''
                let subSentences = line.split('==')
                if (subSentences.length > 2) {
                    let subCount = 0
                    if (line.substr(0, 2) === '==') {
                        subText += '<span class="code-marked">'
                        subCount++
                    }
                    Object.keys(subSentences).forEach((i) => {
                        subText += subSentences[i]
                        if (subCount % 2 === 0 && i < subSentences.length - 1) {
                            subText += '<span class="code-marked">'
                        } else {
                            subText += '</span>'
                        }
                        subCount++
                    })
                    line = subText
                }
            }

            /** STRIKE THROUGH */

            if (line.search('ssttrr') > -1) {
                let subText = ''
                let subSentences = line.split('ssttrr')
                if (subSentences.length > 2) {
                    let subCount = 0
                    if (line.substr(0, 6) === 'ssttrr') {
                        subText += '<div class="code-del">'
                        subCount++
                    }
                    Object.keys(subSentences).forEach((i) => {
                        subText += subSentences[i]
                        if (subCount % 2 === 0 && i < subSentences.length - 1) {
                            subText += '<div class="code-del">'
                        } else {
                            subText += '</div>'
                        }
                        subCount++
                    })
                    line = subText
                }
            }

            /** DEL */

            if (line.search('<del>') > -1) {
                line = line.replace(/<del>/g, '<div class="code-del">')
            }
            if (line.search('</del>') > -1) {
                line = line.replace(/<\/del>/g, '</div>')
            }


            /** EM */

            if (line.search('<em>') > -1) {
                line = line.replace(/<em>/g, '<span class="code-em">')
            }
            if (line.search('</em>') > -1) {
                line = line.replace(/<\/em>/g, '</span>')
            }


            /** BLOCKQUOTE */

            if (line.search('<blockquote>') > -1) {
                line = line.replace(/<blockquote>/g, '<div class="code-blockquote">')
            }
            if (line.search('</blockquote>') > -1) {
                line = line.replace(/<\/blockquote>/g, '</div>')
            }



            /** UL / LI */

            if (line.search('<li>') > -1) {
                if (olCount > 0) {
                    line = line.replace(/<li>/g, `<li> ${olCount}. `)
                    olCount++
                } else {
                    line = line.replace(/<li>/g, '<li> • ')
                }
            }



            /** UL / OL */

            if (line.search('<ol>') > -1) {
                olCount++
            } else if (line.search('<ol start="') > -1) {
                let olSentence = line.split('<ol start="')[1]
                olCount = parseInt(olSentence.split('"')[0])
            } else if (line.search("<ol start='") > -1) {
                let olSentence = line.split("<ol start='")[1]
                olCount = parseInt(olSentence.split("'")[0])
            }
            if (line.search('</ol>') > -1) {
                olCount = 0
            }



            /** TABLE */

            if (line.search('<table>') > -1) {
                line = line.replace(/<table>/g, '<div class="code-table">')
            }
            if (line.search('</table>') > -1) {
                line = line.replace(/<\/table>/g, '</div>')
            }
            if (line.search('<thead>') > -1) {
                line = line.replace(/<thead>/g, '<div class="code-table-thead">')
            }
            if (line.search('</thead>') > -1) {
                line = line.replace(/<\/thead>/g, '</div>')
            }
            if (line.search('<tr>') > -1) {
                line = line.replace(/<tr>/g, '<div class="code-table-tr">')
            }
            if (line.search('</tr>') > -1) {
                line = line.replace(/<\/tr>/g, '</div>')
            }
            if (line.search('<th align="right">') > -1) {
                line = line.replace(/<th align="right">/g, `<div class="code-table-th code-table-align-right">`)
            }
            if (line.search('<th>') > -1) {
                line = line.replace(/<th>/g, '<div class="code-table-th">')
            }
            if (line.search('</th>') > -1) {
                line = line.replace(/<\/th>/g, '</div>')
            }
            if (line.search('<tbody>') > -1) {
                line = line.replace(/<tbody>/g, '<div class="code-table-tbody">')
            }
            if (line.search('</tbody>') > -1) {
                line = line.replace(/<\/tbody>/g, '</div>')
            }
            if (line.search('<td align="right">') > -1) {
                line = line.replace(/<td align="right">/g, `<div class="code-table-td code-table-align-right">`)
            }
            if (line.search('<td>') > -1) {
                line = line.replace(/<td>/g, '<div class="code-table-td">')
            }
            if (line.search('</td>') > -1) {
                line = line.replace(/<\/td>/g, '</div>')
            }

            // console.log('+++++++++++ LINE FINAL +++++++++++', line);

            src[index] = line
        })

        // resp = '<ul><li><p> • <b><a href="https://nodeca.github.io/pica/demo/">pica</a></b> - high quality and fast image </p><p>teste</p></li></ul>' + src.join('')
        resp = src.join('')
        if (footnotes) {
            resp += '<hr />'
            Object.keys(footnotes).forEach((index) => {
                let nfrefs = ''
                // console.log('+++++++++++ FOOTNOTE COUNT +++++++++++', footnotes[index].refsCount);
                // if (footnotes[index].refsCount > 1) {
                //     for (let i = 0; i < footnotes[index].refsCount; i++) {
                //         if (i === 0) {
                //             nfrefs += `<a href="#fnref${footnotes[index].index}">↩</a>`
                //         } else {
                //             nfrefs += `<a href="#fnref${footnotes[index].index}:${i}">↩</a>`
                //         }
                //     }
                // } else {
                //     nfrefs += `<a href="#fnref${footnotes[index].index}">↩</a>`
                // }
                resp += `<p id="fn${footnotes[index].index}">${footnotes[index].index}. ${footnotes[index].label} ${nfrefs}</p>`
            })
        }

        // resp = hljs.highlightAuto(resp).value
        // console.log('+++++++++++ RESP +++++++++++', resp);

        return resp
    },
    checkAssets(items, assets) {
        Object.keys(items).forEach((index) => {
            Object.keys(assets).forEach((i) => {
                if (assets[i].name.search(items[index].id) > -1) {
                    // console.log('+++++++++++ item +++++++++++', items[index].id);
                    // console.log('+++++++++++ asset +++++++++++', assets[i]);
                    // console.log('+++++++++++ search +++++++++++', items[index].id.search(assets[i]) > -1);
                    items[index].asset = assets[i]
                }
            })
        })
        return items
    },
    mountFontPacks(fonts) {
        if (fonts.entities && fonts.entities.length > 0) {
            Object.keys(fonts.entities).forEach((index) => {
                let pack
                let id = 'n'
                if (fonts.entities[index].tokens && fonts.entities[index].tokens.length > 0) {
                    Object.keys(fonts.entities[index].tokens).forEach((i) => {
                        if (!pack) {
                            pack = []
                        }
                        id += fonts.entities[index].tokens[i].id
                        pack.push(fonts.entities[index].tokens[i])
                    })
                    fonts.entities[index].pack = {
                        items: pack,
                        id: id,
                    }
                }
            })
        }
        return fonts
    },
    aliasReplace(colors, sizes, custom, fonts, aliases) {

        let colorAliases = []
        Object.keys(aliases).forEach((index) => {

            Object.keys(colors).forEach((i) => {
                // console.log('+++++++++++ A +++++++++++', aliases[index]);
                // console.log('+++++++++++ B +++++++++++', colors[i]);
                if (aliases[index].value === `{${colors[i].name}}`) {
                    // console.log('+++++++++++ C +++++++++++');
                    aliases[index].sourceValue = colors[i].value
                    aliases[index].sourceType = 'color'
                    colorAliases.push(aliases[index])
                } else if (aliases[index].value === `{${colors[i].id}}`) {
                    // console.log('+++++++++++ D +++++++++++');
                    aliases[index].sourceValue = colors[i].value
                    aliases[index].sourceType = 'color'
                    colorAliases.push(aliases[index])
                }

            })

        })

        Object.keys(colorAliases).forEach((index) => {
            colors.push(colorAliases[index])
        })

        let sizeAliases = []
        Object.keys(aliases).forEach((index) => {

            Object.keys(sizes).forEach((i) => {
                // console.log('+++++++++++ A +++++++++++', aliases[index]);
                // console.log('+++++++++++ B +++++++++++', sizes[i]);
                if (aliases[index].value === `{${sizes[i].name}}`) {
                    // console.log('+++++++++++ C +++++++++++');
                    aliases[index].sourceValue = sizes[i].value
                    aliases[index].sourceType = 'size'
                    sizeAliases.push(aliases[index])
                } else if (aliases[index].value === `{${sizes[i].id}}`) {
                    // console.log('+++++++++++ D +++++++++++');
                    aliases[index].sourceValue = sizes[i].value
                    aliases[index].sourceType = 'size'
                    sizeAliases.push(aliases[index])
                }

            })

        })

        Object.keys(sizeAliases).forEach((index) => {
            sizes.push(sizeAliases[index])
        })

        let customAliases = []
        Object.keys(aliases).forEach((index) => {

            Object.keys(custom).forEach((i) => {
                // console.log('+++++++++++ A +++++++++++', aliases[index]);
                // console.log('+++++++++++ B +++++++++++', custom[i]);
                if (aliases[index].value === `{${custom[i].name}}`) {
                    // console.log('+++++++++++ C +++++++++++');
                    aliases[index].sourceValue = custom[i].value
                    aliases[index].sourceType = 'custom'
                    customAliases.push(aliases[index])
                } else if (aliases[index].value === `{${custom[i].id}}`) {
                    // console.log('+++++++++++ D +++++++++++');
                    aliases[index].sourceValue = custom[i].value
                    aliases[index].sourceType = 'custom'
                    customAliases.push(aliases[index])
                }

            })

        })

        Object.keys(customAliases).forEach((index) => {
            custom.push(customAliases[index])
        })

        // console.log('+++++++++++ colors +++++++++++', colors);


        // Object.keys(colors).forEach((index) => {

        //     if (colors[index].class === 'alias') {
        //         console.log('+++++++++++ A +++++++++++', colors[index]);

        //         colors[index].sourceValue = this.getAliasValue(colors, colors[index])

        //         if (!colors[index].sourceValue) {
        //             colors[index].sourceValue = this.getAliasValue(sizes, colors[index])
        //         }

        //         if (!colors[index].sourceValue) {
        //             colors[index].sourceValue = this.getAliasValue(custom, colors[index])
        //         }

        //         if (!colors[index].sourceValue) {
        //             colors[index].sourceValue = this.getAliasValue(fonts.entities, colors[index], true)
        //         }

        //         console.log('+++++++++++ B +++++++++++', colors[index]);
        //     }

        // })

        // Object.keys(sizes).forEach((index) => {

        //     if (sizes[index].class === 'alias') {

        //         sizes[index].sourceValue = this.getAliasValue(colors, sizes[index])

        //         if (!sizes[index].sourceValue) {
        //             sizes[index].sourceValue = this.getAliasValue(sizes, sizes[index])
        //         }

        //         if (!sizes[index].sourceValue) {
        //             sizes[index].sourceValue = this.getAliasValue(custom, sizes[index])
        //         }

        //         if (!sizes[index].sourceValue) {
        //             sizes[index].sourceValue = this.getAliasValue(fonts.entities, sizes[index], true)
        //         }

        //     }

        // })

        // Object.keys(custom).forEach((index) => {

        //     if (custom[index].class === 'alias') {

        //         custom[index].sourceValue = this.getAliasValue(colors, custom[index])

        //         if (!custom[index].sourceValue) {
        //             custom[index].sourceValue = this.getAliasValue(sizes, custom[index])
        //         }

        //         if (!custom[index].sourceValue) {
        //             custom[index].sourceValue = this.getAliasValue(custom, custom[index])
        //         }

        //         if (!custom[index].sourceValue) {
        //             custom[index].sourceValue = this.getAliasValue(fonts.entities, custom[index], true)
        //         }

        //     }

        // })

        // Object.keys(fonts.entities).forEach((index) => {

        //     Object.keys(fonts.entities[index].tokens).forEach((i) => {

        //         let fontToken = fonts.entities[index].tokens[i]
        //         // console.log('+++++++++++ AQUI +++++++++++', fontToken);
        //         // console.log('+++++++++++ AQUI +++++++++++', fontToken.value);
        //         // console.log('+++++++++++ AQUI A +++++++++++', `${fontToken.value}`.indexOf('{'));
        //         // console.log('+++++++++++ AQUI B +++++++++++', `${fontToken.value}`.lastIndexOf('}'));

        //         if (
        //             fontToken.value &&
        //             `${fontToken.value}`.indexOf('{') === 0 &&
        //             `${fontToken.value}`.lastIndexOf('}') === fontToken.value.length - 1
        //         ) {

        //             fontToken.sourceValue = this.getAliasValue(colors, fontToken)

        //             if (!fontToken.sourceValue) {
        //                 fontToken.sourceValue = this.getAliasValue(sizes, fontToken)
        //             }

        //             if (!fontToken.sourceValue) {
        //                 fontToken.sourceValue = this.getAliasValue(custom, fontToken)
        //             }

        //             if (!fontToken.sourceValue) {
        //                 fontToken.sourceValue = this.getAliasValue(fonts.entities, fontToken, true)
        //             }

        //         }
        //     })


        // })


        return { colors, sizes, custom, fonts }

    },
    getAliasValue(list, alias, font) {

        let value

        Object.keys(list).forEach((i) => {

            if (font) {

                Object.keys(list[i].tokens).forEach((index) => {

                    let fontToken = list[i].tokens[index]

                    if (
                        `{${fontToken.id}}` === alias.value
                    ) {
                        value = fontToken.value
                        if (!fontToken.aliases) {
                            fontToken.aliases = ''
                        }
                        if (fontToken.aliases !== '') {
                            fontToken.aliases += ', '
                        }
                        if (alias.name && alias.name !== '') {
                            fontToken.aliases += `${alias.name}`
                        } else {
                            fontToken.aliases += `${alias.id}`
                        }
                    }

                })

            } else {

                if (
                    list[i].class === 'token' &&
                    `{${list[i].id}}` === alias.value
                ) {
                    value = list[i].value
                    if (!list[i].aliases) {
                        list[i].aliases = ''
                    }
                    if (list[i].aliases !== '') {
                        list[i].aliases += ', '
                    }
                    if (alias.name && alias.name !== '') {
                        list[i].aliases += `${alias.name}`
                    } else {
                        list[i].aliases += `${alias.id}`
                    }
                }

            }

        })

        return value

    },
    timestampToDateString(value) {
        const monthNames = [
            'January',
            'February',
            'March',
            'April',
            'May',
            'June',
            'July',
            'August',
            'September',
            'October',
            'November',
            'December',
        ]
        var date = new Date(parseInt(value))
        var day = date.getDate()
        var month = monthNames[date.getMonth()]
        var year = date.getFullYear()

        // Will display time in 10:30:23 format
        var formattedTime = `${month} ${day}, ${year}`
        return formattedTime
    },
    initSettings: async function () {
        let settings = await Storage.getLocalSettings()
        // TODO implementar se necessário
        await Storage.saveLocalSettings(settings)
        return settings
    },
    saveSettings: async function (settings) {
        await Storage.saveLocalSettings(settings)
        return settings
    },
    getCollectionElements: async function (type, collection) {
        let elements = []
        let folders
        let path = 'collections'
        if (collection && collection !== '') {
            path = `collections/${type}/${collection}`
        }

        let dataFolder = await fs.getDataFolder()
        let elementsFolder = await dataFolder.getEntry(path)
        let typeFolder
        let typeFolderEntries
        if (elementsFolder) {
            typeFolder = await elementsFolder.getEntry(type)
            if (typeFolder) {
                typeFolderEntries = await typeFolder.getEntries()
                if (typeFolderEntries) {
                    folders = typeFolderEntries.filter(
                        (entry) => entry.isFolder
                    )
                    if (folders && folders.length > 0) {
                        await Pulse.executeAsyncWithChildrenAllTask(
                            folders,
                            async (item) => {
                                // console.log(
                                //     '--------------- ASYNC ITEM ---------------',
                                //     item
                                // )
                                let manifestEntry = await item.getEntry(
                                    'manifest.json'
                                )
                                let previewEntry = await item.getEntry(
                                    'preview.png'
                                )
                                let manifestFile = await manifestEntry.read()
                                let previewFile = await previewEntry.read({
                                    format: formats.binary,
                                })
                                let previewByteArray = new Uint8Array(
                                    previewFile
                                )
                                let previewBase64 = await Storage.arrayBufferToBase64(
                                    previewByteArray
                                )
                                let manifest = JSON.parse(manifestFile)
                                manifest.image = `data:image/png;base64, ${previewBase64}`
                                elements.push(manifest)
                            }
                        )
                    }
                }
            }
        }

        return elements
    },
    getCollections: async function (type) {
        let collections = []
        let folders

        let dataFolder = await fs.getDataFolder()
        let collectionsFolder = await dataFolder.getEntry('collections')
        let typeFolder
        let typeFolderEntries
        if (collectionsFolder) {
            typeFolder = await collectionsFolder.getEntry(type)
            if (typeFolder) {
                typeFolderEntries = await typeFolder.getEntries()
                if (typeFolderEntries) {
                    folders = typeFolderEntries.filter(
                        (entry) => entry.isFolder
                    )
                    if (folders && folders.length > 0) {
                        await Pulse.executeAsyncWithChildrenAllTask(
                            folders,
                            async (item) => {
                                // console.log(
                                //     '--------------- ASYNC ITEM ---------------',
                                //     item
                                // )
                                let manifestEntry = await item.getEntry(
                                    'manifest.json'
                                )
                                let previewEntry = await item.getEntry(
                                    'preview.png'
                                )
                                let manifestFile = await manifestEntry.read()
                                let previewFile = await previewEntry.read({
                                    format: formats.binary,
                                })
                                let previewByteArray = new Uint8Array(
                                    previewFile
                                )
                                let previewBase64 = await Storage.arrayBufferToBase64(
                                    previewByteArray
                                )
                                let manifest = JSON.parse(manifestFile)
                                manifest.image = `data:image/png;base64, ${previewBase64}`
                                collections.push(manifest)
                            }
                        )
                    }
                }
            }
        }

        return collections
    },
    getCollectionsItems: async function (type, collection) {
        let items = []
        let folders

        let dataFolder = await fs.getDataFolder()
        let itemsFolder = await dataFolder.getEntry(
            `collections/${type}/${collection}`
        )
        let itemsFolderEntries
        if (itemsFolder) {
            itemsFolderEntries = await itemsFolder.getEntries()
            if (itemsFolderEntries) {
                folders = itemsFolderEntries.filter((entry) => entry.isFolder)
                if (folders && folders.length > 0) {
                    await Pulse.executeAsyncWithChildrenAllTask(
                        folders,
                        async (item) => {
                            // console.log(
                            //     '--------------- ASYNC ITEM ---------------',
                            //     item.name
                            // )
                            let manifestEntry = await item.getEntry(
                                'manifest.json'
                            )
                            let previewEntry = await item.getEntry(
                                'preview.png'
                            )
                            let manifestFile = await manifestEntry.read()
                            let previewFile = await previewEntry.read({
                                format: formats.binary,
                            })
                            let previewByteArray = new Uint8Array(previewFile)
                            let previewBase64 = await Storage.arrayBufferToBase64(
                                previewByteArray
                            )
                            let manifest = JSON.parse(manifestFile)
                            manifest.image = `data:image/png;base64, ${previewBase64}`
                            items.push(manifest)
                        }
                    )
                }
            }
        }

        return items
    },
    getCollectionsItemData: async function (type, collection, asset) {
        let dataFolder = await fs.getDataFolder()
        let assetEntry = await dataFolder.getEntry(
            `collections/${type}/${collection}/${asset}/data.json`
        )
        let assetFile = await assetEntry.read()
        return JSON.parse(assetFile)
    },
}
