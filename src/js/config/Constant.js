const colors = ["#1EBFAF", "#6F12D1", "#0C97E4", "#5FB318", "#6F12D1", "#C88006", "#BC1EBF", "#BF1E2E"];

const GameOptions = {
    user_current_Balance : 0,
    user_curr: null,
    backurl: null,
    PLAYER_ID: null,
    selectedCoinIndex: 0,
    betTime: 0,
    CoinAmount: [100, 200, 500, 1000, 2000, 3000, 5000, 10000],


    CURRENCY_LIST: [],
    POSITIONS: [[492, 579], [852, 582], [581, 752],
    [681, 752], [781, 752], [481, 752], [960, 398],
    [1067, 579], [1427, 582], [1161, 752], [1261, 752],
    [1361, 752], [1061, 752], [700, 342], [1211, 345]]

}
export function convertToK(number) {
    if (Number(number) >= 1000) {
        const result = number / 1000;
        return result + "K";
    } else {
        return number;
    }
}

export { GameOptions, colors }

