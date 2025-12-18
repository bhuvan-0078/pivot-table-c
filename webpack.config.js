var webpack = require('webpack');

module.exports = {
  entry: [
    'babel-polyfill',
    'react-hot-loader/patch',
    './examples/index.jsx'
  ],
  output: {
    filename: 'bundle.js'
  },
  module : {
    rules: [
      {
        test: /\.jsx?$/,
        use: {
          loader: 'babel-loader',
          options: {
            "presets" : [["env", {"modules": "commonjs"}], "react"],
            "plugins": ["react-hot-loader/babel"]
          }
        },
        exclude: /node_modules/,
        include: [
          /examples/,
          /src/
        ],
      },
      {
        test: /\.css$/,
        use: [ 'style-loader', 'css-loader' ]
      }
    ]
  },
  plugins: [
    new webpack.NamedModulesPlugin(),
    new webpack.HotModuleReplacementPlugin(),
    new webpack.ProvidePlugin({
      React: 'react'
    })
  ],
  devServer: {
      contentBase: './examples',
      hot: true,
      port: 8080,
      open: true
    },
  resolve: {
    extensions: ['.js', '.jsx'],
    mainFields: ['browser', 'main'],
    modules: ['node_modules'],
    alias: {
      'react-dom': require.resolve('react-dom/index.js')
    }
  },
};
