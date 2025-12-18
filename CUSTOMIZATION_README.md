# react-pivottable - Customized for React 17

This is a customized version of `react-pivottable` that has been updated to work with **React 17.0.2** and includes additional layout customization features.

## 🚀 Key Features

### React 17 Compatibility
- ✅ Fully compatible with React 17.0.2 and ReactDOM 17.0.2
- ✅ Fixed all deprecated lifecycle methods (`componentWillMount` → `constructor`, `componentWillReceiveProps` → `componentDidUpdate`)
- ✅ Properly configured webpack and babel for React 17

### New Layout Options
- **Layout 1 (Default)**: Controls on left/top - the original layout
- **Layout 2**: Chart on left, controls on right - optimized for wider screens

### Enhanced Features
- Improved drag and drop functionality
- Better state management for renderer updates
- Fixed Plotly chart rendering issues

## 📦 Installation

```bash
npm install --save react@17.0.2 react-dom@17.0.2
npm install --save react-pivottable
```

**Important**: This package requires React 17.0.2 exactly (not React 18+).

## 🎨 Usage with Layout Customization

### Basic Usage with Layout Option

```jsx
import React from 'react';
import PivotTableUI from 'react-pivottable/PivotTableUI';
import 'react-pivottable/pivottable.css';
import TableRenderers from 'react-pivottable/TableRenderers';

const data = [
  {attribute1: 'value1', attribute2: 'value2'},
  // ... more data
];

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      layout: 'left', // 'left' or 'right'
      pivotState: {
        data: data,
        rows: [],
        cols: [],
        // ... other pivot state
      }
    };
  }

  render() {
    return (
      <div>
        <select 
          value={this.state.layout}
          onChange={(e) => this.setState({layout: e.target.value})}
        >
          <option value="left">Layout 1: Controls on Left/Top</option>
          <option value="right">Layout 2: Controls on Right</option>
        </select>
        
        <PivotTableUI
          layout={this.state.layout}
          renderers={TableRenderers}
          {...this.state.pivotState}
          onChange={s => this.setState({pivotState: s})}
        />
      </div>
    );
  }
}
```

## 🎯 Layout Options

### Layout 1: 'left' (Default)
- **Controls Position**: Left and top sides
- **Chart Position**: Right side
- **Best For**: Standard pivot table usage

### Layout 2: 'right'
- **Controls Position**: Right side panel
- **Chart Position**: Left side (70% width)
- **Best For**: Wide screens, when you want the chart to be the focus

## 🔧 Configuration

### Layout Prop

```jsx
<PivotTableUI
  layout="left"  // or "right"
  // ... other props
/>
```

### All Available Props

The component accepts all standard `react-pivottable` props plus:

- `layout` (string): `'left'` or `'right'` - Controls the layout arrangement

See the original [README.md](README.md) for all other available props.

## 🛠️ Development

### Running the Examples

```bash
npm install
npm start
```

Then open `http://localhost:8080` in your browser.

### Building

```bash
npm run build
```

## 📝 Changes from Original

1. **React 17 Compatibility**
   - Updated to use React 17.0.2
   - Fixed deprecated lifecycle methods
   - Fixed ReactDOM.render import issues

2. **Layout Customization**
   - Added `layout` prop to `PivotTableUI`
   - Implemented Layout 2 (controls on right)
   - Added CSS for new layout

3. **Bug Fixes**
   - Fixed drag and drop onChange handler
   - Improved state management for renderer updates
   - Fixed Plotly loading and rendering

## 📄 License

MIT (same as original react-pivottable)

## 🙏 Credits

Based on the original [react-pivottable](https://github.com/plotly/react-pivottable) by Plotly, customized for React 17 compatibility and enhanced with layout options.

