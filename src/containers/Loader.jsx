const PropTypes = require('prop-types')
const React = require('react')
require('../components/code.css')

const { Box, Button, Textinput } = require('@fabricio.farias/uibox-xd')

const _utils = require('../util/utils')

class Loader extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            readme: ''
        }
    }

    componentDidMount() {
        var _this = this
        var xhr = new XMLHttpRequest();
        xhr.onreadystatechange = function () {
            if (this.readyState == 4 && this.status == 200) {
                _this.setState({
                    readme: xhr.responseText
                });
            }
        };
        xhr.open("GET", `https://s3.amazonaws.com/fireblade.io/dspreader/dspreader.md?v=${Date.now()}`, true);
        xhr.send();
    }

    render() {
        let readme = <div
            className="ub-box ub-full-h ub-align-v-c-c"
            style={{
                height: '80px',
            }}
        >
            <div className="ub-box ub-align-v-c-c ub-p-10">
                <img
                    src="../../images/loading.gif"
                    style={{ height: '10px' }}
                />
            </div>
        </div>
        if (this.state.readme !== '') {
            readme = <div className="code" style={{
                border: '1px solid #eaeaea',
                borderRadius: '3px',
                marginTop: '0px',
            }} dangerouslySetInnerHTML={{ __html: _utils.toMarkdown(this.state.readme) }} />
        }

        return (
            <div className="ub-box ub-full-size ub-v-box home-container">
                <div
                    className="ub-box ub-full-h ub-align-v-t-c ub-bw-1 ub-bc-gray-200 ub-br-3"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)' }}
                >
                    <Box
                        direction="v"
                        width="100%"
                        flex="1"
                        space="10px"
                        padding="10px 10px 10px 10px"
                        align="t-l"
                        wrap={true}
                    >
                        <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-400 ub-fc-gray-800 ub-fw-500 ub-m-t-3">Load Package</div>
                        <Box
                            direction="v"
                            width="100%"
                            height="auto"
                            space="5px"
                            margin="5px 0px 0px 0px"
                            align="t-l"
                            wrap={true}
                        >
                            <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-3">Choose a location that we can load the package from.</div>
                            <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-3">Please make sure you select a folder that has a dsp.json file.</div>
                            <div className="ub-m-b-2 ub-fs-25 ub-fc-gray-400 ub-fw-500 ub-m-t-10">PACKAGE LOCATION</div>
                            <div className="ub-box ub-full-h-size ub-h-box ub-wrap">
                                <div className="ub-flex-1 ub-box">
                                    <Textinput
                                        width="100%"
                                        placeholder="path/to/dsp/package"
                                        className="ub-flex-1"
                                        value={this.props.dspPath}
                                        disabled={this.props.loading ? true : false}
                                        readonly
                                    />
                                </div>
                                <div
                                    className="ub-box"
                                    style={{ width: 'auto', paddingLeft: '5px' }}
                                >
                                    <Button
                                        label="Select"
                                        disabled={this.props.loading ? true : false}
                                        onClick={this.props.onLoadPackage}
                                    />
                                </div>
                            </div>
                        </Box>
                    </Box>
                </div>
                <div
                    className="ub-box ub-flex-1 ub-full-h ub-align-v-t-l ub-bw-0 ub-bc-gray-200 ub-br-3 ub-m-t-20"
                    style={{
                        overflowX: 'hidden',
                        overflowY: 'auto',
                    }}
                >
                    <div className="ub-box ub-full-h ub-align-h-t-l ub-fs-50 ub-fc-gray-700 ub-m-t-0">{readme}</div>
                </div>
            </div>
        )
    }
}

Loader.propTypes = {
    onLoadPackage: PropTypes.func,
}

module.exports = Loader
