const _ = require('lodash');

function randomNum () {
    return _.random(1, 100);
}

module.exports = randomNum;