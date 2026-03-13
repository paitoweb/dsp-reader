const PropTypes = require('prop-types')
const React = require('react')

const _utils = require('../util/utils')

class Lazy extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            loading: true,
            height: `60px`,
            // closedHeight: `60px`,
        }

        // this.onResize = () => {
        //     console.log('+++++++++++ RESIZED +++++++++++');
        // }
        this.onScroll = () => {
            if (this.lazy && this.lazy.offsetParent) {
                this.setLoading(this.lazy.offsetParent.getBoundingClientRect(), this.lazy.getBoundingClientRect())
            }
        }
    }

    async componentDidMount() {

        await this.awaitParent()

        // let _this = this

        // setTimeout(() => {
        //     _this.lazy.offsetParent.addEventListener('scroll', () => {
        //         _this.setLoading(_this.lazy.offsetParent.getBoundingClientRect(), _this.lazy.getBoundingClientRect())
        //     })
        //     _this.setLoading(_this.lazy.offsetParent.getBoundingClientRect(), _this.lazy.getBoundingClientRect())
        // }, 500);


        // if (this.lazy) {
        //     // console.log(this.lazy);

        //     // this.lazy.offsetParent.addEventListener('scroll', (e) => {
        //     //     console.log('+++++++++++ scrolll +++++++++++', e);
        //     // })

        //     // console.log('this.lazy.offsetParent.offsetTop', this.lazy.offsetParent);

        //     // if (this.lazy.offsetParent) {
        //     //     console.log('this.lazy.offsetParent.offsetTop', this.lazy.offsetParent.offsetTop);
        //     //     console.log('this.lazy.offsetParent.getBoundingClientRect()', this.lazy.offsetParent.getBoundingClientRect());
        //     // }
        //     // console.log('this.lazy.offsetTop', this.lazy.offsetTop, this.props.name);
        //     // console.log('this.lazy.getBoundingClientRect()', this.lazy.getBoundingClientRect());
        // }

    }

    componentDidUpdate(prevProps) {

        // console.log('+++++++++++ WILLLLL UPDATE SIM +++++++++++');

        // if (this.lazy && typeof prevProps.mounted === "undefined" && this.props.mounted === true) {
        //     console.log('+++++++++++ MOUNTED +++++++++++', prevProps.mounted, this.props.mounted);
        //     console.log('+++++++++++ MOUNTED +++++++++++', this.lazy.parentNode.nodeName);
        //     console.log('+++++++++++ MOUNTED +++++++++++', this.lazy.offsetParent);

        //     // this.lazy.parentNode.addEventListener('load', () => {
        //     //     console.log('+++++++++++ LOADED +++++++++++');
        //     //     // _this.setState({
        //     //     //     mounted: true,
        //     //     // });
        //     // })

        //     // let _this = this
        //     // setTimeout(() => {
        //     //     console.log('+++++++++++ this.lazy.offsetParent +++++++++++', _this.lazy.offsetParent.getBoundingClientRect());
        //     // }, 500);

        //     // this.lazy.offsetParent.addEventListener('scroll', () => {
        //     //     this.setLoading(this.lazy.offsetParent.getBoundingClientRect(), this.lazy.getBoundingClientRect())
        //     // })
        //     // this.setLoading(this.lazy.offsetParent.getBoundingClientRect(), this.lazy.getBoundingClientRect())
        // }

        if (this.lazy && typeof prevProps.opened !== "undefined" && prevProps.opened !== false && this.props.opened === false) {
            // console.log('+++++++++++ MOUNTED +++++++++++', prevProps.opened, this.props.opened);
            // console.log('+++++++++++ MOUNTED +++++++++++', this.lazy.parentNode.nodeName);
            // console.log('+++++++++++ MOUNTED +++++++++++', this.lazy.offsetParent);

            this.setState({
                height: '60px'
            });

            // this.lazy.parentNode.addEventListener('load', () => {
            //     console.log('+++++++++++ LOADED +++++++++++');
            //     // _this.setState({
            //     //     mounted: true,
            //     // });
            // })

            // let _this = this
            // setTimeout(() => {
            //     console.log('+++++++++++ this.lazy.offsetParent +++++++++++', _this.lazy.offsetParent.getBoundingClientRect());
            // }, 500);

            // this.lazy.offsetParent.addEventListener('scroll', () => {
            //     this.setLoading(this.lazy.offsetParent.getBoundingClientRect(), this.lazy.getBoundingClientRect())
            // })
            // this.setLoading(this.lazy.offsetParent.getBoundingClientRect(), this.lazy.getBoundingClientRect())
        }

    }

    componentWillUnmount() {
        if (this.lazy && this.lazy.offsetParent && this.onScroll) {
            this.lazy.offsetParent.removeEventListener('scroll', this.onScroll)
        }
        // console.log('+++++++++++ UNMOUNTED +++++++++++');
    }

    async awaitParent() {
        if (this.lazy && this.lazy.offsetParent && this.onScroll) {
            // console.log('+++++++++++ this.lazy.offsetParent +++++++++++', this.lazy.offsetParent.getBoundingClientRect());
            // this.lazy.offsetParent.addEventListener('onresize', this.onResize)
            this.lazy.offsetParent.addEventListener('scroll', this.onScroll)
            this.setLoading(this.lazy.offsetParent.getBoundingClientRect(), this.lazy.getBoundingClientRect())
        } else {
            await _utils.awaiter(500)
            await this.awaitParent()
        }
    }

    setLoading(viewport, element) {
        let height = `${element._height}px`
        let loading = this.state.loading
        if ((element._y + element._height) > (viewport._y - 100) && element._y < (viewport._y + viewport._height + 0)) {
            // if (element._y > (viewport._y + 150) && element._y < (viewport._y + 550)) {
            loading = false
        } else {
            loading = true
        }
        // console.log(loading, `${element._y} > ${(viewport._y + 100)} && ${element._y} < ${(viewport._y + 450)}`, this.props.name)
        // console.log('+++++++++++ SET LOADING +++++++++++', loading);
        if (loading !== this.state.loading && height !== this.state.height) {
            this.setState({
                loading,
                height: `${element._height}px`
            });
        } else if (loading !== this.state.loading) {
            this.setState({
                loading,
            });
        } else if (height !== this.state.height) {
            this.setState({
                height: `${element._height}px`
            });
        }
    }

    render() {

        // console.log('+++++++++++ offsetParent +++++++++++', document.getBoundingClientRect());
        // console.log('document.documentElement.offsetTop', document.documentElement.offsetTop);
        // console.log('document.documentElement.clientWidth', document.documentElement.clientWidth);
        // console.log('document.documentElement.clientHeight', document.documentElement.clientHeight);
        // console.log('document.documentElement.offsetWidth', document.documentElement.offsetWidth);
        // console.log('document.documentElement.offsetHeight', document.documentElement.offsetHeight);
        // console.log('document.documentElement.scrollWidth', document.documentElement.scrollWidth);
        // console.log('document.documentElement.scrollHeight', document.documentElement.scrollHeight);
        // console.log('document.body.clientWidth', document.body.clientWidth);
        // console.log('document.body.clientHeight', document.body.clientHeight);
        // console.log('document.body.offsetWidth', document.body.offsetWidth);
        // console.log('document.body.offsetHeight', document.body.offsetHeight);

        // if (this.lazy) {
        //     // console.log(this.lazy);
        //     if (this.lazy.offsetParent) {
        //         console.log('this.lazy.offsetParent.offsetTop', this.lazy.offsetParent.offsetTop);
        //         console.log('this.lazy.offsetParent.getBoundingClientRect()', this.lazy.offsetParent.getBoundingClientRect());
        //         //     console.log('this.lazy.offsetParent.height', this.lazy.offsetParent.height);
        //         //     console.log('this.lazy.offsetParent.offsetTop', this.lazy.offsetParent.offsetTop);
        //     }
        //     // console.log('this.lazy.clientTop', this.lazy.clientTop);
        //     // console.log('this.lazy.height', this.lazy.height);
        //     console.log('this.lazy.offsetTop', this.lazy.offsetTop, this.props.name);
        //     // console.log('this.lazy.offsetWidth', this.lazy.offsetWidth);
        //     // console.log('this.lazy.offsetHeight', this.lazy.offsetHeight);
        //     // console.log('this.lazy.clientWidth', this.lazy.clientWidth);
        //     // console.log('this.lazy.clientHeight', this.lazy.clientHeight);
        //     // console.log('this.lazy.style.width', this.lazy.style.width);
        //     // console.log('this.lazy.style.Height', this.lazy.style.Height);
        //     // console.log('this.lazy.scrollWidth', this.lazy.scrollWidth);
        //     // console.log('this.lazy.scrollHeight', this.lazy.scrollHeight);
        //     console.log('this.lazy.getBoundingClientRect()', this.lazy.getBoundingClientRect());
        // }

        // console.log('+++++++++++ LAZY ELEM render +++++++++++', this.lazy);

        let visibility = 'visible'
        let opacity = 1
        let content
        let condition
        if (this.state.loading === true) {
            // opacity = 0.3
            // visibility = 'hidden'
        } else {
            content = this.props.children
        }
        // content = this.props.children
        // }

        return (
            <div
                ref={(elem) => {
                    this.lazy = elem
                }}
                style={{
                    backgroundColor: 'transparent',
                    width: '100%',
                    // height: this.state.height,
                    minHeight: this.state.height,
                    opacity: opacity,
                    // visibility: visibility,
                    // marginTop: '100px',
                    overflow: 'hidden'
                }}
            >
                {content}
            </div>
        )
    }
}

Lazy.propTypes = {
    description: PropTypes.string,
    id: PropTypes.string,
    lastUpdated: PropTypes.string,
    lastUpdatedBy: PropTypes.string,
    name: PropTypes.string,
    tags: PropTypes.array
}
Lazy.defaultProps = {
    name: 'Lazy Name'
}

module.exports = Lazy
