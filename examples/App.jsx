import React from 'react';
import tips from './tips';
import {sortAs} from '../src/Utilities';
import TableRenderers from '../src/TableRenderers';
import createPlotlyComponent from 'react-plotly.js/factory';
import createPlotlyRenderers from '../src/PlotlyRenderers';
import PivotTableUI from '../src/PivotTableUI';
import '../src/pivottable.css';
import Dropzone from 'react-dropzone';
import Papa from 'papaparse';

// Create Plot component - will be initialized when Plotly is available
let Plot = null;

class PivotTableUISmartWrapper extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            pivotState: props,
            plotReady: false
        };
    }

    componentDidMount() {
        // Ensure Plotly is loaded
        if (typeof window !== 'undefined') {
            if (window.Plotly) {
                if (!Plot) {
                    Plot = createPlotlyComponent(window.Plotly);
                }
                this.setState({ plotReady: true });
            } else {
                // Wait for Plotly to load
                const checkPlotly = setInterval(() => {
                    if (window.Plotly) {
                        Plot = createPlotlyComponent(window.Plotly);
                        this.setState({ plotReady: true });
                        clearInterval(checkPlotly);
                    }
                }, 100);
                
                // Timeout after 5 seconds
                setTimeout(() => clearInterval(checkPlotly), 5000);
            }
        }
    }

    componentDidUpdate(prevProps) {
        // Only update state if props changed from parent (not from internal onChange)
        // Exclude layout from props check since it's passed separately
        const propsChanged = 
            prevProps.rendererName !== this.props.rendererName ||
            prevProps.rows !== this.props.rows ||
            prevProps.cols !== this.props.cols ||
            prevProps.data !== this.props.data;
        
        if (propsChanged) {
            // Props changed from parent, sync state (layout is handled separately as prop)
            const newPivotState = Object.assign({}, this.props);
            // Remove layout if it exists in props (it's passed separately)
            delete newPivotState.layout;
            this.setState({ pivotState: newPivotState });
        }
    }

    render() {
        // Create renderers - ensure Plotly renderers are included when ready
        const renderers = (Plot && this.state.plotReady)
            ? Object.assign({}, TableRenderers, createPlotlyRenderers(Plot))
            : TableRenderers;
        
        // Get current renderer name from state
        const currentRendererName = this.state.pivotState.rendererName || 'Table';
        
        // Ensure the selected renderer exists in the renderers object
        const validRendererName = currentRendererName in renderers 
            ? currentRendererName 
            : Object.keys(renderers)[0];
        console.log('this.props.layout', this.props.layout);
        // Get layout from props (default: 'left')
        const layout = this.props.layout || 'left';
        
        console.log('PivotTableUISmartWrapper render - layout prop:', this.props.layout, 'resolved:', layout);
        
        return (
            <PivotTableUI
                key={`pivot-${this.state.plotReady}-${validRendererName}-${layout}`}
                renderers={renderers}
                rendererName={validRendererName}
                layout={layout}
                {...this.state.pivotState}
                onChange={s => {
                    // Update local state immediately - this triggers re-render
                    this.setState({pivotState: s}, () => {
                        // Debug: Log state update
                        console.log('PivotTableUI onChange - new state:', s);
                    });
                    // Also notify parent if needed
                    if (this.props.onChange) {
                        this.props.onChange(s);
                    }
                }}
                unusedOrientationCutoff={Infinity}
            />
        );
    }
}

export default class App extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            mode: 'demo',
            filename: 'Sample Dataset: Tips',
            textarea: '',
            layout: 'right', // 'left' or 'right' - passed as prop
            pivotState: {
                data: tips,
                rows: ['Payer Gender'],
                cols: ['Party Size'],
                aggregatorName: 'Sum over Sum',
                vals: ['Tip', 'Total Bill'],
                rendererName: 'Grouped Column Chart',
                sorters: {
                    Meal: sortAs(['Lunch', 'Dinner']),
                    'Day of Week': sortAs([
                        'Thursday',
                        'Friday',
                        'Saturday',
                        'Sunday',
                    ]),
                },
                plotlyOptions: {width: 900, height: 500},
                plotlyConfig: {},
                tableOptions: {
                    clickCallback: function(e, value, filters, pivotData) {
                        var names = [];
                        pivotData.forEachMatchingRecord(filters, function(
                            record
                        ) {
                            names.push(record.Meal);
                        });
                        alert(names.join('\n'));
                    },
                },
            },
        };
    }

    onDrop(files) {
        this.setState(
            {
                mode: 'thinking',
                filename: '(Parsing CSV...)',
                textarea: '',
                pivotState: {data: []},
            },
            () =>
                Papa.parse(files[0], {
                    skipEmptyLines: true,
                    error: e => alert(e),
                    complete: parsed =>
                        this.setState({
                            mode: 'file',
                            filename: files[0].name,
                            pivotState: {data: parsed.data},
                        }),
                })
        );
    }

    onType(event) {
        Papa.parse(event.target.value, {
            skipEmptyLines: true,
            error: e => alert(e),
            complete: parsed =>
                this.setState({
                    mode: 'text',
                    filename: 'Data from <textarea>',
                    textarea: event.target.value,
                    pivotState: {data: parsed.data},
                }),
        });
    }

    render() {
        // Debug: Check if component is rendering
        if (typeof window !== 'undefined' && window.console) {
            console.log('App component is rendering', this.state);
        }
        
        return (
            <div>
                <div style={{padding: '20px', background: '#f0f0f0', marginBottom: '20px'}}>
                    <h3>✅ App.jsx is Loading!</h3>
                    <p>If you see this, the component is working.</p>
                </div>
                <div className="row text-center">
                    <div className="col-md-3 col-md-offset-3">
                        <p>Try it right now on a file...</p>
                        <Dropzone
                            onDrop={this.onDrop.bind(this)}
                            accept="text/csv"
                            className="dropzone"
                            activeClassName="dropzoneActive"
                            rejectClassName="dropzoneReject"
                        >
                            <p>
                                Drop a CSV file here, or click to choose a file
                                from your computer.
                            </p>
                        </Dropzone>
                    </div>
                    <div className="col-md-3 text-center">
                        <p>...or paste some data:</p>
                        <textarea
                            value={this.state.textarea}
                            onChange={this.onType.bind(this)}
                            placeholder="Paste from a spreadsheet or CSV-like file"
                        />
                    </div>
                </div>
                <div className="row text-center">
                    <p>
                        <em>Note: the data never leaves your browser!</em>
                    </p>
                    <br />
                </div>
                <div className="row">
                    <h2 className="text-center">{this.state.filename}</h2>
                    <div className="text-center" style={{marginBottom: '10px'}}>
                        <label style={{marginRight: '10px'}}>Layout: </label>
                        <select 
                            value={this.state.layout || 'left'}
                            onChange={(e) => {
                                const newLayout = e.target.value;
                                console.log('Layout changed to:', newLayout);
                                this.setState({
                                    layout: newLayout
                                });
                            }}
                            style={{
                                padding: '5px 10px',
                                fontSize: '14px',
                                border: '1px solid #a2b1c6',
                                borderRadius: '4px',
                                backgroundColor: '#fff'
                            }}
                        >
                            <option value="left">Layout 1: Controls on Left/Top</option>
                            <option value="right">Layout 2: Controls on Right</option>
                        </select>
                    </div>
                    <br />

                    <PivotTableUISmartWrapper 
                        {...this.state.pivotState} 
                        layout={this.state.layout}
                    />
                </div>
            </div>
        );
    }
}
