// const math = require('./math');
import {div} from './math.js';


// core modules
const files = require('fs');
const os = require('os');
const http = require('http');
const path = require('path');

// http.createServer

// let sum = math.add(1,5);
// let product = math.mul(5,5);
let quotient = div(10,5);
console.log(quotient);
