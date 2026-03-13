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
            rows: 0,
            cols: 0,
            paddingTop: 0,
            paddingRight: 0,
            paddingBottom: 0,
            paddingLeft: 0,
            hAlign: 'left',
            vAlign: 'top',
            bgWidth: '0px',
            bgHeight: '0px',
            selectedTile: null,
        }

        // this.onPaddingTopChange = (e) => {
        //     if (e.target.value) {
        //         this.setState({
        //             paddingTop: parseInt(e.target.value),
        //         })
        //     }
        // }
        // this.onPaddingRightChange = (e) => {
        //     if (e.target.value) {
        //         this.setState({
        //             paddingRight: parseInt(e.target.value),
        //         })
        //     }
        // }
        // this.onPaddingBottomChange = (e) => {
        //     if (e.target.value) {
        //         this.setState({
        //             paddingBottom: parseInt(e.target.value),
        //         })
        //     }
        // }
        // this.onPaddingLeftChange = (e) => {
        //     if (e.target.value) {
        //         this.setState({
        //             paddingLeft: parseInt(e.target.value),
        //         })
        //     }
        // }

        this.onRowsChange = (e) => {
            if (e.target.value) {
                let value = parseInt(e.target.value)
                if (value > 12) {
                    value = 12
                }
                let index = `${value}-${this.state.cols}`
                let tileBgSize = this.getTileBgSize(index)
                this.setState({
                    selectedTile: index,
                    rows: tileBgSize.rows,
                    cols: tileBgSize.cols,
                    bgWidth: tileBgSize.bgWidth,
                    bgHeight: tileBgSize.bgHeight,
                })
            }
        }
        this.onColsChange = (e) => {
            if (e.target.value) {
                let value = parseInt(e.target.value)
                if (value > 12) {
                    value = 12
                }
                let index = `${this.state.rows}-${value}`
                let tileBgSize = this.getTileBgSize(index)
                this.setState({
                    selectedTile: index,
                    rows: tileBgSize.rows,
                    cols: tileBgSize.cols,
                    bgWidth: tileBgSize.bgWidth,
                    bgHeight: tileBgSize.bgHeight,
                })
            }
        }

        this.onHorizontalAlignChange = (e) => {
            this.setState({
                hAlign: e.target.value,
            })
        }
        this.onVerticalAlignChange = (e) => {
            this.setState({
                vAlign: e.target.value,
            })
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

    onSelectTile(index) {
        // console.log('--------------- ON SELECT TILE ---------------', index)
        let tileBgSize = this.getTileBgSize(index)
        this.setState({
            selectedTile: index,
            rows: tileBgSize.rows,
            cols: tileBgSize.cols,
            bgWidth: tileBgSize.bgWidth,
            bgHeight: tileBgSize.bgHeight,
        })
    }

    onHoverTile(index) {
        if (!this.state.selectedTile) {
            let tileBgSize = this.getTileBgSize(index)
            // console.log(
            //     '--------------- ON HOVER TILE ---------------',
            //     index,
            //     tileBgSize
            // )
            this.setState({
                rows: tileBgSize.rows,
                cols: tileBgSize.cols,
                bgWidth: tileBgSize.bgWidth,
                bgHeight: tileBgSize.bgHeight,
            })
        }
    }

    getTileBgSize(index) {
        let indexSentences = index.split('-')
        let rows = parseInt(indexSentences[0])
        let cols = parseInt(indexSentences[1])
        let rowSpace = rows * 2
        let colSpace = cols * 2
        return {
            rows: rows,
            cols: cols,
            bgWidth: `${cols * 10 + colSpace - 2}px`,
            bgHeight: `${rows * 10 + rowSpace - 2}px`,
        }
    }

    onCreateTiles() {
        if (this.state.rows > 0 && this.state.cols > 0) {
            this.props.onCreateTiles({
                rows: this.state.rows,
                cols: this.state.cols,
                paddingTop: this.state.paddingTop,
                paddingRight: this.state.paddingRight,
                paddingBottom: this.state.paddingBottom,
                paddingLeft: this.state.paddingLeft,
                hAlign: this.state.hAlign,
                vAlign: this.state.vAlign,
            })
        }
    }

    render() {
        // <Box
        //                 width="100%"
        //                 height="auto"
        //                 space="10px"
        //                 direction="h"
        //                 align="c-c"
        //                 margin="10px 0px 0px 0px"
        //                 wrap={false}
        //             >
        //                 <Textinput
        //                     type="number"
        //                     label="Padding Top"
        //                     labelOnTop={true}
        //                     min="0"
        //                     quiet={true}
        //                     value={this.state.paddingTop}
        //                     onChange={this.onPaddingTopChange}
        //                     onEnter={this.onCreateTiles.bind(this)}
        //                 />
        //                 <Textinput
        //                     type="number"
        //                     label="Padding Right"
        //                     labelOnTop={true}
        //                     min="0"
        //                     quiet={true}
        //                     value={this.state.paddingRight}
        //                     onChange={this.onPaddingRightChange}
        //                     onEnter={this.onCreateTiles.bind(this)}
        //                 />
        //             </Box>
        //             <Box
        //                 width="100%"
        //                 height="auto"
        //                 space="10px"
        //                 direction="h"
        //                 align="c-c"
        //                 margin="10px 0px 0px 0px"
        //                 wrap={false}
        //             >
        //                 <Textinput
        //                     type="number"
        //                     label="Padding Bottom"
        //                     labelOnTop={true}
        //                     min="0"
        //                     quiet={true}
        //                     value={this.state.paddingBottom}
        //                     onChange={this.onPaddingBottomChange}
        //                     onEnter={this.onCreateTiles.bind(this)}
        //                 />
        //                 <Textinput
        //                     type="number"
        //                     label="Padding Left"
        //                     labelOnTop={true}
        //                     min="0"
        //                     quiet={true}
        //                     value={this.state.paddingLeft}
        //                     onChange={this.onPaddingLeftChange}
        //                     onEnter={this.onCreateTiles.bind(this)}
        //                 />
        //             </Box>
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
                        Add Tiles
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
                    <div
                        style={{ width: '146px' }}
                        onMouseOut={this.onGridOut.bind(this)}
                    >
                        <h5>Format</h5>
                        <div className="dialog-create-tiles-container">
                            <div
                                className="dialog-create-tiles-tile-bg"
                                style={{
                                    width: this.state.bgWidth,
                                    height: this.state.bgHeight,
                                }}
                            />
                            <div className="dialog-create-tiles-container">
                                <div className="ub-box ub-h-box">
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '1-1'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '1-1'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '1-2'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '1-2'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '1-3'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '1-3'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '1-4'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '1-4'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '1-5'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '1-5'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '1-6'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '1-6'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '1-7'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '1-7'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '1-8'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '1-8'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '1-9'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '1-9'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '1-10'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '1-10'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '1-11'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '1-11'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '1-12'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '1-12'
                                        )}
                                    />
                                </div>
                                <div className="ub-box ub-h-box">
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '2-1'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '2-1'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '2-2'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '2-2'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '2-3'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '2-3'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '2-4'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '2-4'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '2-5'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '2-5'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '2-6'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '2-6'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '2-7'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '2-7'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '2-8'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '2-8'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '2-9'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '2-9'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '2-10'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '2-10'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '2-11'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '2-11'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '2-12'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '2-12'
                                        )}
                                    />
                                </div>
                                <div className="ub-box ub-h-box">
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '3-1'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '3-1'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '3-2'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '3-2'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '3-3'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '3-3'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '3-4'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '3-4'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '3-5'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '3-5'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '3-6'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '3-6'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '3-7'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '3-7'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '3-8'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '3-8'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '3-9'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '3-9'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '3-10'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '3-10'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '3-11'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '3-11'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '3-12'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '3-12'
                                        )}
                                    />
                                </div>
                                <div className="ub-box ub-h-box">
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '4-1'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '4-1'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '4-2'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '4-2'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '4-3'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '4-3'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '4-4'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '4-4'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '4-5'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '4-5'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '4-6'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '4-6'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '4-7'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '4-7'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '4-8'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '4-8'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '4-9'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '4-9'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '4-10'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '4-10'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '4-11'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '4-11'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '4-12'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '4-12'
                                        )}
                                    />
                                </div>
                                <div className="ub-box ub-h-box">
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '5-1'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '5-1'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '5-2'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '5-2'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '5-3'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '5-3'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '5-4'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '5-4'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '5-5'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '5-5'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '5-6'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '5-6'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '5-7'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '5-7'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '5-8'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '5-8'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '5-9'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '5-9'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '5-10'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '5-10'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '5-11'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '5-11'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '5-12'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '5-12'
                                        )}
                                    />
                                </div>
                                <div className="ub-box ub-h-box">
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '6-1'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '6-1'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '6-2'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '6-2'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '6-3'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '6-3'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '6-4'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '6-4'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '6-5'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '6-5'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '6-6'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '6-6'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '6-7'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '6-7'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '6-8'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '6-8'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '6-9'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '6-9'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '6-10'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '6-10'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '6-11'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '6-11'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '6-12'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '6-12'
                                        )}
                                    />
                                </div>
                                <div className="ub-box ub-h-box">
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '7-1'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '7-1'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '7-2'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '7-2'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '7-3'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '7-3'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '7-4'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '7-4'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '7-5'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '7-5'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '7-6'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '7-6'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '7-7'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '7-7'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '7-8'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '7-8'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '7-9'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '7-9'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '7-10'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '7-10'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '7-11'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '7-11'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '7-12'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '7-12'
                                        )}
                                    />
                                </div>
                                <div className="ub-box ub-h-box">
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '8-1'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '8-1'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '8-2'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '8-2'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '8-3'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '8-3'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '8-4'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '8-4'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '8-5'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '8-5'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '8-6'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '8-6'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '8-7'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '8-7'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '8-8'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '8-8'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '8-9'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '8-9'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '8-10'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '8-10'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '8-11'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '8-11'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '8-12'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '8-12'
                                        )}
                                    />
                                </div>
                                <div className="ub-box ub-h-box">
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '9-1'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '9-1'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '9-2'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '9-2'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '9-3'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '9-3'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '9-4'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '9-4'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '9-5'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '9-5'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '9-6'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '9-6'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '9-7'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '9-7'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '9-8'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '9-8'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '9-9'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '9-9'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '9-10'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '9-10'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '9-11'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '9-11'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '9-12'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '9-12'
                                        )}
                                    />
                                </div>
                                <div className="ub-box ub-h-box">
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '10-1'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '10-1'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '10-2'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '10-2'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '10-3'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '10-3'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '10-4'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '10-4'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '10-5'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '10-5'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '10-6'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '10-6'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '10-7'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '10-7'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '10-8'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '10-8'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '10-9'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '10-9'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '10-10'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '10-10'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '10-11'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '10-11'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '10-12'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '10-12'
                                        )}
                                    />
                                </div>
                                <div className="ub-box ub-h-box">
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '11-1'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '11-1'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '11-2'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '11-2'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '11-3'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '11-3'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '11-4'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '11-4'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '11-5'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '11-5'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '11-6'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '11-6'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '11-7'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '11-7'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '11-8'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '11-8'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '11-9'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '11-9'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '11-10'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '11-10'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '11-11'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '11-11'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '11-12'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '11-12'
                                        )}
                                    />
                                </div>
                                <div className="ub-box ub-h-box">
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '12-1'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '12-1'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '12-2'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '12-2'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '12-3'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '12-3'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '12-4'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '12-4'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '12-5'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '12-5'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '12-6'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '12-6'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '12-7'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '12-7'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '12-8'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '12-8'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '12-9'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '12-9'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '12-10'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '12-10'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '12-11'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '12-11'
                                        )}
                                    />
                                    <div
                                        className="ub-p-4 ub-bw-1 ub-bc-gray-400 dialog-create-tiles-tile"
                                        onMouseOver={this.onHoverTile.bind(
                                            this,
                                            '12-12'
                                        )}
                                        onClick={this.onSelectTile.bind(
                                            this,
                                            '12-12'
                                        )}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="ub-flex-1 ub-box ub-align-v-t-l ub-m-l-10">
                        <h5>Properties</h5>
                        <Box
                            width="100%"
                            height="auto"
                            space="10px"
                            direction="h"
                            align="c-c"
                            wrap={false}
                        >
                            <Textinput
                                type="number"
                                label="Rows"
                                placeholder="1-12"
                                min="0"
                                max="12"
                                labelOnTop={true}
                                quiet={true}
                                value={this.state.rows}
                                onChange={this.onRowsChange}
                                onEnter={this.onCreateTiles.bind(this)}
                            />
                            <Textinput
                                type="number"
                                label="Columns"
                                placeholder="1-12"
                                min="0"
                                max="12"
                                labelOnTop={true}
                                quiet={true}
                                value={this.state.cols}
                                onChange={this.onColsChange}
                                onEnter={this.onCreateTiles.bind(this)}
                            />
                        </Box>
                        <Box
                            width="100%"
                            height="auto"
                            space="10px"
                            direction="h"
                            align="c-c"
                            margin="10px 0px 0px 0px"
                            wrap={false}
                        >
                            <Select
                                label="Horizontal Alignment"
                                labelOnTop={true}
                                flex="1"
                                height="auto"
                                value={this.state.hAlign}
                                data={[
                                    {
                                        label: 'left',
                                        value: 'left',
                                    },
                                    {
                                        label: 'center',
                                        value: 'center',
                                    },
                                    {
                                        label: 'right',
                                        value: 'right',
                                    },
                                ]}
                                onChange={this.onHorizontalAlignChange.bind(
                                    this
                                )}
                            />
                            <Select
                                label="Vertical Alignment"
                                labelOnTop={true}
                                flex="1"
                                height="auto"
                                value={this.state.vAlign}
                                data={[
                                    {
                                        label: 'top',
                                        value: 'top',
                                    },
                                    {
                                        label: 'center',
                                        value: 'center',
                                    },
                                    {
                                        label: 'bottom',
                                        value: 'bottom',
                                    },
                                ]}
                                onChange={this.onVerticalAlignChange.bind(this)}
                            />
                        </Box>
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
                        onClick={this.onCreateTiles.bind(this)}
                    >
                        Create
                    </button>
                </Box>
            </div>
        )
    }
}

DialogCreateTiles.propTypes = {
    onCreateTiles: PropTypes.func,
}

module.exports = DialogCreateTiles
