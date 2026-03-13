const PropTypes = require('prop-types')
const React = require('react')
require('./DialogCreateTiles.css')

const {
    Box,
    Divider,
    Textinput,
    Select,
} = require('@fabricio.farias/uibox-xd')

class DialogCreateTiles extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            borderOpacity: props.borderOpacity ? props.borderOpacity : 50
        }

        this.onBorderOpacityChange = (e) => {
            this.setState({
                borderOpacity: e.target.value
            });
        }
    }

    componentDidMount() { }

    onGridOut(e) {
        // console.log('--------------- info ---------------', e.target.className)
        if (
            !this.state.selectedTile &&
            e.target.className !==
            'ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile'
        ) {
            this.setState({
                rows: 0,
                cols: 0,
                bgWidth: '0px',
                bgHeight: '0px',
            })
        }
    }

    onSave() {
        this.props.onSave({
            borderOpacity: this.state.borderOpacity
        })
    }

    render() {
        return (
            <div
                className="ub-box ub-v-box dialog-container"
                style={{ width: '500px' }}
            >
                <Box
                    width="100%"
                    height="26px"
                    space="10px"
                    direction="h"
                    align="c-l"
                >
                    <img
                        style={{
                            width: 'auto',
                        }}
                        src="../../images/icon@2x.png"
                    />
                    <div className="ub-flex-1 ub-box ub-full-v-size ub-align-v-c-l ub-p-t-1 ub-fs-300 ub-fw-500 ub-fc-gray-700">
                        Setup
                    </div>
                </Box>
                <Divider margin="12px 0px 12px 0px" />
                <Box
                    width="100%"
                    flex="1"
                    space="10px"
                    direction="h"
                    align="t-l"
                >
                    <div className="ub-box ub-align-h-c-l ub-full-h ub-m-t-10 ub-wrap ub-fs-50 ub-fc-gray-500">
                        <div>{`Grid Opacity: ${this.state.borderOpacity}%`}</div>
                        <input className="ub-flex-1" style={{ width: '80px' }} type="range" min={0} max={100} step={5} value={this.state.borderOpacity} onChange={this.onBorderOpacityChange} />
                    </div>
                </Box>
                <Box
                    width="100%"
                    height="30px"
                    space="10px"
                    direction="h"
                    align="c-r"
                    margin="12px 0px 0px 0px"
                >
                    <button
                        uxp-variant="primary"
                        onClick={this.onSave.bind(this)}
                    >
                        Save
                    </button>
                </Box>
            </div>
        )
    }
}

DialogCreateTiles.propTypes = {
    onSave: PropTypes.func,
}

module.exports = DialogCreateTiles
