
'use strict';

const $ = s => document.querySelector(s);
const AR = '٠١٢٣٤٥٦٧٨٩';
const ar = n => String(Math.round(n)).replace(/[0-9]/g, d => AR[+d]);
const clamp = (v,a,b) => v < a ? a : v > b ? b : v;
const rand = (a,b) => a + Math.random()*(b-a);
const wait = ms => new Promise(r => setTimeout(r, ms));




'use strict';

const TW = 40, TH = 20;
let ART_W = 224, ART_H = 250;
let CX = ART_W / 2, CY = 62;
let curN = 0;

const art = document.createElement('canvas');
art.width = ART_W; art.height = ART_H;
const mainCtx = art.getContext('2d');
mainCtx.imageSmoothingEnabled = false;
let ctx = mainCtx;

const layer = document.createElement('canvas');
let layerKey = '';

const iso = (x, y) => [CX + (x - y) * TW / 2, CY + (x + y) * TH / 2];
const hash = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
const R = v => Math.round(v);

const SPR = {
  sand: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAC1ElEQVR4nO2YS2gTQRjH/73YZpvNLtk8uqmxLwhofVCKR8/iwaPSq5TgTfTgOfTsoeJNgngVPXqQnhR6lKAIpVBISRrdNGk3bto1JpEwHmTDZsw2zWtT8ftdhpnd/WZm/99jdwCCIAiCIAiCIAiCIAiCIAiCcA1tI8FGOf/YqCbWNhLMPCojNDuPSkkHAERurrm+HtcnTCVXmSiLqP0wISsBAIA4FcHxvgZxKoJiZhexO09dW5drExkfn7FKSUejXoOhH0JWAjD0Q0QXrzY3b7VuesTQJ0glV5l64Twa9VpzkwCQ3t7BwsUYgD8ekNv60nwpVquo08jvfcVy/MXQ1jk0w7zivNIAWsad+rISwM9qFV6fNBSPGLhBPsbT2ztQQn4A6KovK4G/PENRp2EelQeaIwZmyCnGndpOyp/kMZWSDsGvQL7+oO/1921g581D5vVJaNRrzUXaldSLpaai/PVOOcDetvOU2LUrfeeInh+0K25tgo/dkxR3qgLW9U7328f7yRFdP/Dp5X027hFQPSrBK8nQsrm2McsrZr2kTkrzHsKPt7Mz7pmEls1BCgYBAEv3np96Xz17QCoZZxXzGOFIGGbZwPzSck8Kd1sV7M8Vd9MQ/AoKmRwAYDmeHL4H8GyurzDBK0L0CRD8Cr5/2ztVdv/8/oNj38I+btmxFDfLBtjYuZ43bjGwKrD1+jGrlg2IPgFm2UBQVQea/WUlgIN8HqG5BRQyOUxIMhbvPhl9FeBx8ohusru9egBoUbyo7eNW4u3Z+w7gsTwiPBtFpaTDI3haEhnQvlrYE+BBPg+vJKOgFeCfjg5EcR4X/gXibEKScZBJwyeLCKqqY2y3i/GKeYwbj179e/8CPFbVmLt8ydEj3FCcx/XzgHdrt5nXN4nGrzoiM1Fo2RwiM1HXFOcZ2YmQ/TvCTcXPHJvrKyM9EyQIgiAIgiAIgiAIgiAIgviv+A0bs1/4UM347QAAAABJRU5ErkJggg==',
  path: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADA0lEQVR4nO2YwUsbQRTGP1vQJmaTxagxK7aJpTmoFCSUglC8tPQvaCu59eC1tFDPoecIlt6K91LbY0+huYjgRUJLUUHbSqy4qdENm2SNiSDTQ9kwWXY1TbIboe93Wd7O7sy8fd97MzsAQRAEQRAEQRAEQRAEQRAEQTiGnIyzTo7f1amB5WScacUCBkOjKOcVAID08JXj83F8wFQixq6HBlE91iD6++vahCEJucwOIo9eOzYvxwbSpX52WoWqHEH090NVjjAyfhul3zKEIal2dVIRV+weIJWIMTkZZ2en1TrnV5fTAFBzOrn0CQCwt/ENZ6dVKNl9yMk4SyVittYI276wuvaGlfNKzWljpAHU3ddtPi10+6RSgcfrs0URbe/QmOOry2mMTdzA5voupqajNRtAXbvR1j8Eny7+4DC0YqGtNaJtHfE5vrqcxtR0tE7uvG0Vad62Uozo78fV7h64+/wQ7zxref4td7D98TnzeH1Qsvt1zvGR5yNsbDeLtPE5K+VM3h3Hr0wO9+feNe1H0y9a5biVM1bt/P1a3w30x19bqRH//EIqEWPSSACVYh4en4gva5umkTRGjHfuPGes3rdKG1U5Qo+rF+tftxCO/H1+8unbhv1qWgHpxVlW1koISAFoBRWjk1HLiAGwrP4XrQpWtjAkIbfzEwBQKpYBANHZRfsVYGRlYYa5PQIErxsAUD05vrC66+u+ma0/r2OmhB5XL7SCCtbVDaA5x3XatgpsfJhjlYIKweuGVlAxEAw2VAvOi7BRUYfZLAbDN3GQ2cM1n4jxx4nOrwJGrBTRaK6brR58xH9sZfBk/vPl2wcY4RUBAC63q6ECCKC2aTrMZuHxiTiQD+D2CC1J3QrbfzbSi7MMAHZ39hAKBzAQDAIwz22zHC9rJdx78d62eTr2N6ivGuGJMZTziqki+Ij3DY+0JccvwvHzgKWXD5g07MdhTkUoHMD3bRm3IhIAOBJxIx07EeL3EXbm+KVnZWGmo2eCBEEQBEEQBEEQBEEQBEEQ/xV/AMHPUu8+r7I+AAAAAElFTkSuQmCC',
  newland: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAC1ElEQVR4nO2YS2gTQRjH/73YZpvNLtk8uqmxLwhofVCKR8/iwaPSq5TgTfTgOfTsoeJNgngVPXqQnhR6lKAIpVBISRrdNGk3bto1JpEwHmTDZsw2zWtT8ftdhpnd/WZm/99jdwCCIAiCIAiCIAiCIAiCIAiCcA1tI8FGOf/YqCbWNhLMPCojNDuPSkkHAERurrm+HtcnTCVXmSiLqP0wISsBAIA4FcHxvgZxKoJiZhexO09dW5drExkfn7FKSUejXoOhH0JWAjD0Q0QXrzY3b7VuesTQJ0glV5l64Twa9VpzkwCQ3t7BwsUYgD8ekNv60nwpVquo08jvfcVy/MXQ1jk0w7zivNIAWsad+rISwM9qFV6fNBSPGLhBPsbT2ztQQn4A6KovK4G/PENRp2EelQeaIwZmyCnGndpOyp/kMZWSDsGvQL7+oO/1921g581D5vVJaNRrzUXaldSLpaai/PVOOcDetvOU2LUrfeeInh+0K25tgo/dkxR3qgLW9U7328f7yRFdP/Dp5X027hFQPSrBK8nQsrm2McsrZr2kTkrzHsKPt7Mz7pmEls1BCgYBAEv3np96Xz17QCoZZxXzGOFIGGbZwPzSck8Kd1sV7M8Vd9MQ/AoKmRwAYDmeHL4H8GyurzDBK0L0CRD8Cr5/2ztVdv/8/oNj38I+btmxFDfLBtjYuZ43bjGwKrD1+jGrlg2IPgFm2UBQVQea/WUlgIN8HqG5BRQyOUxIMhbvPhl9FeBx8ohusru9egBoUbyo7eNW4u3Z+w7gsTwiPBtFpaTDI3haEhnQvlrYE+BBPg+vJKOgFeCfjg5EcR4X/gXibEKScZBJwyeLCKqqY2y3i/GKeYwbj179e/8CPFbVmLt8ydEj3FCcx/XzgHdrt5nXN4nGrzoiM1Fo2RwiM1HXFOcZ2YmQ/TvCTcXPHJvrKyM9EyQIgiAIgiAIgiAIgiAIgviv+A0bs1/4UM347QAAAABJRU5ErkJggg==',
  wall: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACxElEQVR4nO2ZvU7bUBiG30rtxIgEAwSEQtKJsYIlF8AVVAyVWDpyAwwMDNwAvYBsuYAOljIhZaFiZCkxEQoBJCJV6tBK3egQvc7xsY/PSY6T2NH3jIY4fr6/8xkAQRAEQRAEQRAEQRDKxsvP9pvP59/n9SDzxleclC4Aqngv7HrfrzQBSBPvhvdotgKv+xY+AFkZ95UHChyANPHT80tcnJ3g9PwSANA42AMAdG7upv6ewgXAlPFueA9gFITtyhr6gyEAoLqz6fV9hQlAVqkz49uVtdh1X3kAeOd9B09chxvltzbW8fj8GlUAAHRu7qb2WFgFuAy3qMevb7G1sR79nPLHR4flOQU637+9AUC1Vo+u2YZb4h7XtwBG4nkxtwCkiQftKzw+vwIwD7fewxOApHy9thsNRh9mHoC0Ug/aVwDGUqbhxvKmdLMVoF7bjX6v0HuASZzSRB9uQFJch60CAB/+/fnq85y5B8A01YFkGTdbQepwU1uBGVf3AGAsHr78jkd0QnILgGlzUye1KaOmVqB8WsYpPvj194fPc3vvAaaM9x6eYmL9wRDHR4exjKo9nHXOA/mLk6krIKvUKWbLqK0VgNmJk4kDMO3mBiTFddQBOWtxYg1A1gJD9Iz3B8PUjKrLjj7cKD8vcWINgMvmppc6odTF2Uns+jyGmytOLUDxaq0eC0LjYC+SZMZZ7rq8/lmyKHFiDUAv7EZV8PnLSEbf1SmvH2f9wTBWQUUSJ9YAqA8NjOWrO5uJPd3UCgwcUBxx4tQC6nGl/hFC3ew4CPVWoHzRxIk1AGlHlmmz01sBKK44sQZAP650efW1tEzixKkF0jY302tpWcSJ0xCc5LW0LOLEeRV2fS0tizhxCkCRNre8sb4ONz59jP0XdlnEiXMLLJs4sQZgWcWdqayu7FdWV/YX/RyCIAiCIAiCIAiCkB//AUJYWV/l81LAAAAAAElFTkSuQmCC',
  wall_new: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAC/ElEQVR4nO2ZsWsaYRjGn5RugS4B0yEqkmCG0KUdAp1KoUs6dQvtWLpnc3MIXbL5Dzj6L5wuFiehg10kQ2yKaEJRS6EIhW52CM/53Zc777t8p97J+xsv3nnP877Pe+8ZQBAEQRAEQRAEIYVMR52ZzfmP4rqRdTG4vrQ6P/UG2JIaA6ajzsyv3XtXPavrPrY6ewVQtN7qXjM+P/j6iTdgkXDb/AMpMICw1fMHR67w3lUP1Zpjdd3EGMDKPnn6Yks9TuFv3r7D4PrSU3Vb8UACDDDJOIWXyhVcnJ+hVK4AAF69fAYAcL58e/D3r90A04yzE0rlCgq5DPrDCQBgv5C1+v61G0D8Mk5Y8UIu4zluKx5YoQFRMu433Cg+v7eLwe0YQEpmQJSMEwpjxlvtLvJ7u+7f2f4fP5wk/ylgkvGg4abTancB3AmPi5VFwC/j9UbTbeeg4fajfwPgvvjiYdF6DQZiNCBKxuuNJoC5qKDhxvam6GrNQfGw6H4uETMgSsbrjaYrmiwabkGtzqgAwL9f4082929tgEnG2QV6G1drju9wU6PAiqt7ADAX/v3nH6+jEYktAn4ZL5UrnkkdVNGgKFC8X8Up/Ob33682921sQNTnOIdXteYsrKguXo3CMoWTUAOiZJyiWPGwioZFAViecBJqgGnGTTY3XbiOOiCXLZwYR2DRrq5XvD+c+FZUXXaCorAq4STUAL+M65ub3uqEoi7OzzzHVzHcTNkK+8B01Jmx4qy+urK22l0Uchm34oPbsSfDFK+fS9YlnBjNgPzBEQDg9P3dzqHv6hSvT/T+cOKeCySj4jqhBugVo/j9Qvbenh4UBRoHJEc4MRqC6uNK/RFC3ew4CNUoAHPxSRNOQg3we2QFbXZ6FIDkCiehBuiPK128+lqaJuHEKAJ+m1vQa2lahBOjIRjltTQtwonxJmj6WpoW4cTIgCRtbnETugmevH7u+Zf0pggnxhHYNOEk1IBNFW5Mdmf7OLuzfbzu+xAEQRAEQRAEQRCE+PgPfxHOsCZIbVgAAAAASUVORK5CYII=',
  wall_rd: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADYklEQVR4nO2YP2gaURzHPy0NFNqhUDCQxEgwZ7s4lmZx6VBw6FYIDgGhzVaXjg4OGZwLZusiZJDMGYSsLgkZXRJPKamt0EAgQwKBDnawv/P57+7FU3OG95k83t1573vf3/f93oHBYDAYDAaDwWAwGAyGflqnh+37foZp8ljnpNbpYfuhCuEpQMOu0bBrwMMU4pHXCYk3r9rpVJKYtQ5A1Io5Y0uv33teH3S0BABIp5IAD04IzwfPZj62ASpHVQASG3EqR1XyuQww/0J4ZkB0bQXoTBy6QgjznhFPdE6Krq3Q+PELgEg4BEB2pwBAPpehZte751oxZ+mcB0doZ4BYP7ER5+fvP874efPC+e0WlpWD3Xbiw5fACaLVB0TCoR7rry4vsrq86BxLQBZLZWp2nZpdHyiNqBWjcrAbuPLQcoDYHrpvXJxw3rxwBICOCDI+D2Gp5QD1jYsYlaOqI0bMWnesL2LMS1hqCSCTUW0fCYcGAlFEgI4Q6VSS7E7BGR9WGiLEfZWHpxXfxZc//336/LscR8IhzpsXI8MwnUpSLJUHVgcpDYD9vYIjgloaDbvGrIPS0wF266q6cHu9vXB7vQ29qT8sDNWJqqUB3V5icytD1IoRtWI9jlCX0FmhpXb45bO3ANbSiziA6givMBQnFEtlRwDollU+lyG7U7i3sLzTH7gJATiTEOurboBuQEpTpQalXCvMSoixbuwmhCpCsVR2glLNCOiIoC6T/Z3lrDZdvm7oJoTkwaiwlD5BDUToCgG9rpiWEFrL4CialzfHzcubY7t1Ve0PS9X+w8JStb8EojoOvWJMq4/Q2gx50by8OVaPrSW2oeMIdRutIpPc3Oq85f29wtBxEUFdXmFym66phIvfsHQbHxaWfgTwVQKjcCsNGN455nOZgUDs7yESG/GhnaUfZtJ16YTlqDCU8XQq6Syf0LuEVk7Oxp7HRDLAC7eMUO0tQShC9HeW8nVKhJCVxA8zEUBwE8IrDEUItduE/yKcnI39TPe6L59UZ/np67dghaAu44SlbLNhUJBxmGkJjMKtNNQwhI4YNbs+MRECIYCgG5biCPV7w7gESgBBxxH9DdG4BObjpBteYRn4PsAvbo7we++5EEAYJYQf5koAoV8Ig8FgMBgMBoPBYDAY7sY/lItPtY46amwAAAAASUVORK5CYII=',
  wall_rd_new: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADtUlEQVR4nO2YP0gbYRiHH0sHoVAKxURaTQjGOIQsdShIBxFc4iRdSgNdUnc3Nwfp4uYuLoLi5mQWQRxEcNAlOBgtoiniHwQRBLd0ON/Ld2fuT3Imucj3TDm+cNz3y/s+35sDjUaj0Wg0Go1Go6nB/eV+pd3P0EzeeH3h7OSQ+8v9ymsN4q2fL52dHAJGNbzvHe5q6hO1GM8KKB2VzM8SxGvCM4DxiUlKRyVLECqd3hq+HJAaSplB2Dfc6Y7w7Ofs2JdKPpclNZQCIJ5Mm2vve4e7ijvL5sbjyTSd5gjPCgBYWimYbXB2cmiRYqc7wvMUGB3JAEYIxnWZ7d0i83PTgOGIzY11ALNKVMJ+cnhWwECiH6gGsb1btKx3uiN8zQEDiX7+npYBSMQiAMzMLgAwPzdtnhBSAbJZ+eXDPEf4kiAYFbC9W2R0JMPZvytz/fT82vxcS5abG+uW1sh8+xWqAHxJMBGLWEo/3hcl3hc1r/O5LFBblmGfI3y1AFRLX4IQJwhqCMZ6VZapoRTxZJrNjfVnbSCOANpyhPqqAPUXV4OQ8k8NpcwylyCcZAk8k6JUSzuqwVcAshm17BOxyDMhqr2ez2XJ57LMzC6Y62GcIzxLbizz+Xd3T3RRrhOxCKfn144yzOeyLK0ULKcDVFsDYG110dystAYYAdol2eyTw7MCji/uio83V1OPN1dTYLV+LRmqG1VbA6re+PFzingyTTyZbvsc4SnB8u3DnnwehCmA7p7oopcM1TlBRQ1B1mdmF0xZQmvniLpu1v/x3VeAwU8fMmAEoa7LZqX01WqAajgyVKmitAfVqjmioZu5BaGGsLRSMEWpOgKMENT/FPbJUh2omumIQGm6BSE+cJKlTJaqEKEaBFirQoIYn5i0zAvFneVKkKrwdQw6Ub592CvfPuwdX9wV7bJUy7+WLC2T5ZMQ1XWwhuE2RwTB9yTohipKqE+WIsO11cWa6xKCeryCEdr95X5F2qNRmnK+BpWl23otWbbNAV7UI8taMlTX7e8jVFkGcUBL/nz4kaWTDGU9n8uaxydYj9DC1kHD+3gRB3jh5giLLJ9EKEHYJ0t5OyVByEkShJYEILgF4SVDCUKuhdGRDIWtg4afqa1vZ15qsvye/9OeOSAobnMEuP/NhueBNEJLW8AJt9ZQZQhGGKWj0ouFEIoABL+ylIpwes9YD6EKQPBTEfaBqFFC9YraCS9Zhn4OCIpbRQS9d0cEIDgFEYSOCkCwB6HRaDQajUaj0Wg0Gk19/Ac3+rWNM7eAswAAAABJRU5ErkJggg==',
  gate: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAETElEQVR4nO2ZXWhbVQDHf9nazNZSl6VtvmwoWLS1KiWyaXEwUKYVfSoMEUXdm90g7EllMBg+KPRJR6l7EB+Gg+1BxhR1IJPg9EFKhgU/avShtt6kTdvdtU262SnXh3DSfK333NybNLfc31N7k5x7fv+b809yLjg4ONiZqxfHNDOvb7JqIvVGiIfCQVPj2C4Aq8QFuywZpY6EwkFC4SCL8cuWjGe7d4AQT/yRYqMzaXo82wRwbfyIBjlxgJlkhuz07wz0PWRq3IYPoJK4lTRsAHrif6XXeNQXIJlSTJ2n4QKQEQf45eYeXrTgfA0TgBFxgLGTb7Csrpo+77YHYFT87dERvJ52AOYXUnjuazN1/m0LwKh4fOpXV+6RES0UDjL546Ql86h7ANWL5/CHfJbOp24BmBUXJL65QNfLowAMRgbp6vCYmlfNA7BK/LVDvdq0oub/3//EftJLaqWnGqJmAVglfvz5fg1gbf1OTeZpeQBWiR/o9WrPDt6Pmt0oOh7c15r/e15ZaJwlYJX4+68/rqmZf4hNpYqO773XTYu7iVOXFMb6zf8IEhgO4OrFMe2Zl97KT94q8Y+jT2mLK7fLju9ry73uq8QGNHvx+7uMTnlLpAMo3YioVbkJWtxNdLbfw7l4bhwhfnyoueh5yqy5d4NuAKXii/HLXBs/otWq3Lr2trB7l4tMs5dz8bW8+AO700zNLMPQYyRTCsFASFpyK3QDKBSH2paby+ViInYD2LzikfabAKxkc887dUnhxNGH9aYtjfQSqEe5waZ4Zu43Rp7sYSk3PD8olHWAP+TjzvotWYWKSAWgzCbrVm4jff+yvHqbL+fYfJziDtgTCBEKB0kvqXz2+RUZhbuiG4Aymyzaga1luaXU3NWMvvsm/Z9+wOkLlTsA4Mz4J5KKW6MbQHNrC1CfcgOYiN3g8HNfcDbWgd9f3gFA0VWfOP9txXnIIt0BQvz82ZP0Db1adlIryk08PvrhSlkHCKayHmApLz4c6Y5euT53RtajFOkAThw9jLpSviFpdbmVdoAgMPAIgQH4OvbTR99NJo4NR7qjANNz6nVZh0pU/VW4FuUmOqCQ1p4HgZw4QOt/t6aHI91RIT6zmPm+Wgcw8CkgeO+d0xzo9ZbdkJQpN0C3AwTDLxxinWJx2LziZsUFugHMKwv5PbhKGCk3uHsHCNLuIHTUXlxQ9RKoptygvAMEU1kPuD11ExdIBVB486GW5Qb1ExfoL4GSrWc9MTPlBvUTFxhaAn5fwDblJotUAOKn57K6aptyk0U3AL8vUPF4o5ebLIaWwPxCyjblJotUAIW3ouxSbrLoL4GSW1F2KTdZDH8K/FlyrFHLTRbpAIKBUNH9+EYvN1mkAxCbEN02KTdZdHdTjr3ydNEvv58Tf+8IcYH0O6BwBwbsLy6Q3k/baeIC3QB2qrg0PZ1tB3s62w5u9zwcHBwcHBwcHBwcHBwcLOR/sOPZbJnbFFoAAAAASUVORK5CYII=',
  gate_open: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADfklEQVR4nO2ZX0hTURzHv+sP0rCFlM7dy+ZAMCUCmWkIglAEIj0F0oMiBb3kg0hIhRDhS4iPJtlLPQQSPvRgBflilPYSMimwMCMw7d5tTtnMqZTU7UF+axviPfPcv3I/j/vzO+fzPeds95wDODg42JnxkX6F5/uHtOqI0ZC4GBC46tguAK3EiQOaVDEQMSBADAiIh0c1qWe7GUDic18j+F0sc9ezTQCTgy0KsC0OAPNyCuuzX3Cq8iRXXcsHsJO4llg2ADXx70trOO31QY5IXO1YLgAWcQD4lCzARQ3as0wA+YgDQH/PFawkfnK3a3oA+Yrfun4Jx4s8AIBoLIKiY4Vc7ZsWQL7i4Y+fXQDw8ukvpaevF1PvpzTph+EB7FW8vbFcAYBr3V2a9sewAHjFn7z95gKAspJHSuuNbgBAdagaJSeKuPqlewB7FSdIvL2xXCkrOZp+vfZsLZaWE9z90y0AXnGCZoBeaB6AVuIsRKWYdZaAkeLSAv8miMg7gPGRfuX85ZvpzhsprgfMAeQeRFhFnHc2qAaQKx4Pj2JysEUxU1yOSBB8oia1VAPIFAfMH3GtYV4CVhQvFb3Y2tjkqsEUgLQgW0pc8IkQAwKWlhN49nyMq5ZqANKCnHUCa5WpPjD4WJM6qgEcdh8BsPuzOj2uGkXmqD8Yfs3VNvNvAIkPP+xBZX2bK3eTYhTuYAVW5OW0eFPI3zk2vTiw13rMAXRdvYDEagr3bt/NGnWjZkBVXQ0A4NWbD0MTU3MdTSF/JwDMLiameerm/STY09eLyvo2152WaoWWhZ5kigOA+8/mbFPI30ni8/HUO576qiM38eK+srWxCTkiIbGaQnwmnH6PAtBjBjSf2V5iKdfBtDjwf8R5xQnVGRCVYukzOCMgcY+nYAgA/ibXdBEnTD8UJXLFkzqLE0wB8F4+7IZZ4oT6EtDg6HknzBYn8loCpV4f4jN8DVpFnGAKgLaePDcxVhMnVAMo9fq4GrCqOJHXEojGIsyftbo4wRSAGBCYr6LsIk6oLwHRy1TIbuIE979AVV0Nmteh2E2cYA5A8IlZ/wLuYAWqgtubFMFTYDtxgjkAOoTwBysAZO/Okkn7iROqu7iO1nNZd3Mzcz903Z0ZDfMMyDyBAewvTjDv4/ebOKEawH4VZyZYXNgQLC5sMLsfDg4ODg4ODg4ODg4ODhryD4fxybjA5kBEAAAAAElFTkSuQmCC',
  house: 'data:image/png;base64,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',
  house_up: 'data:image/png;base64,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',
  well_dry: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAB+klEQVR4nO2WMUgbURjHf0opHRSEloCBYOzQJRkKIejWza2DCQQHRchWyBSXYHHNJBnCgVtAEClS00EnQdDNIGiGBKTTtcErHB2ESAku6RDufN69u/cS6tT84Mi7vO99//+97zvewZgx/zsTQROJ2EzfGbc7d4FxKlR5XgQtyizGhX/MvixOB28erwmpAYB4dModFzPJUfWVBBo4b/56NlGR0B4oZpKY1j31CzMwQW1nk/yncuC8mEO7B2TIFqsaTJwPYlLXwHMxNjCyAW99deotQ7sJvQLFTNJ9VVNvX/Ph/SyVemtoE9oGDg8MAG5/WgCcfd1nLjLN8e7g17TuKW2sA5BeSAOQzRWUebVKUNpYp2rUXPGtz2V+2F3ftWPsAnDZuKRq1FzTYWjvQLNxRbNxBYDd7WHf3ErjHBMAFPLKvNIdSMRm+qJ7J6nd7WF3e6EJxZj82mMJDg8MaaNqvwUq4VHjfQacp68ataEEVTg94d0FXw+0O3cT2VyhX93eBCAOnF4HHzYqXs6neDc/GGdzBd+ZoV2CyPSroYR140OP49WVJff+6NuJOw6rryj8cXmwPvJgUam3pCdm6LeeaKJj/SYWfeMz48URFeP/mN+JR6ekJpQfm07TiLvhFZDdA+x9eWp06B2QGfGyurLkEwoT/OeMegqOcfgL5TrdDUZHwOsAAAAASUVORK5CYII=',
  well_water: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACFUlEQVR4nO2WwUsbQRTGf9XGk4UURWggNOTQHDZgsZh6y81eCoUUxIMg9CbtKUIJ/gHSgxUMC94CgohoDRRCwfbSnLSVgod4aE/barcQFAqKBy/bQ9lhOju7O4Z6Mh8see/NzPu+vHnLW+iii+uOG2ELVjrp+fbB4e/QfXGIy3Mz7FBpLCNFHE+3zwRqHlWEVgBAJtUv7HIp3yl/LEIFNPd/XRmpjMgeKJfyOO4Z9V0nNEFteY5nM/Oh63IO4x7QQXc4rsHk9TD0mAq4KnQFdCxAvV+T+9bBuAlVgnIpL17VB9kBivfvsFhvXVqEsYCtDRuAnz9cAD6+WePu0C0aK39/HfeMyuw0AKMPRwF4OvEiNq/RFVRmp6naNUG+1GrzvX0aeDZPEgDsfdqjateE6CgYV+AoO8JSqy38ezMVPh98BaBg5YS9eZKgYOU4yiaM8morYKWTnqzeT1qwciKmI1fXXr7bF7GtDVvbqEYV0JGoZJ0iUAH/31ftWoBErYIqMirm94RaBe0wstJJr7owJ/wd7zaN7SaPHxUBhN3YbgbOqvHnwwPCfvV6JTAzjN4CHaGOPCoehshxPDU5Lvy3x33CliuhQhb6ZPACgKELl8V6SzsxI7/1ZBGH7jHp1GBAjCqq98uHwP5z5xuZVL9WROzHpt80cjVUAp0PsLr+/h//0hXQCVExNTkeIIoi/O/odAp24eMPwJ72Asx4QwYAAAAASUVORK5CYII=',
  garden_dry: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAFWElEQVR4nO2Zy28TVxSHP8eP2IPtGb9IGpvELaGqCDSIssgmabpgV5Qq/AF02T0L/gG2rIvUVRdsqIRou0DqBgUWpSqNLFQQAgpxmhA3KcnEDs7Dj+lifG88dkKdEOxKvd8qM773nHuOf+fMGQcUCoVCoVAoFAqFQqFQKBQKhUKhUCgUirYwdMSwho4YVqf8d3XKMdjBX710lk8+iNGpJHQ0AQBPni501H/HEwDw2/NXPPzTdHXCd8cS0Cj5TpVA27MuAr1w7jSmmZf3DSPMtz9OA7RVDW1zJAIfH04BoIf9TWsMI4xp5vn+7jOgPYl45w5E4BOjgwCs5jeA5gSI4Ouv26GIPRkWwbRyILF27OM+AIrrW/IzLeBruta0gL2uuN5k686Dl7TqV/huda2nlUXC6ORImuxiAWBHB/WNbGJ0kNX8hvymI7rmuO5y2f1XD/tZzW/Qk9ABMHc4t7AFSPtv8j85kgZmWkpCywkASPcFyS4WpANxkPr6FgHOza/IfSJI8ZlhhB1268tB7EslI03rLpw7TXZ2UVw2+Z8cSXPj3gw37s20HNOeEvDhsfeYyixIByIRZ47FAVgrblC1qgAMHA7xd3GLqlVlZbUIwHzOJB7T+WtptUnqmyXLsW+zZPEim5OlAfAimwPschKlBUhlinNdvXSWb76bhl2Uuu8ENE5tFa+HidFB3KUy2cUCodD2YbOLBVLJiKPpvT/QKxtdt645bIl1S4V1ua/L1cXG+qZUSE9tf6S2110qMzE6SDrhF6W54znfxL4GocmRtOzqhhEm3RcEIBrYzmcqGXHsaZTzboh9ImhRPvVPCXepDNhfQL1dW5E2rU6Xe1KAoOL1MJ8z6Y8Fefh4lrGTvQAUcVO1tohrPqip4lCwG3DKt/EpABCP2U1wPmc67letKpoWoLC0jBtbWS73dlybJYsCFQBCiSjjw+U9xbInBVy+Nn3l/h+vAEj2GlS8HpK9BjMv1wDoSehEdI2K1yNVEdd8RHSN358uEtE1kr0Gr9c2sSoWQc3P8zmToOanJ6HTk9AJan7H/bjmoyehU/F6pMzFmv5YkJ6ELn0B3M7Mcfna9JUDTcDQEcOyLAj4fRcBfvr5OTfv2NPaan5DHqCwtAw45V7x2iIbH05x9/4MhhFm4HCIVDKCHvYzeibNgyc5srOLjkFofDjFgyc5Kl4PppmX+2C71MRnguu3MoB9Tstq7f2i5UFIGLNqJg91d+FxuShbFl99fpypzAKJwwYAWk2S9SUgJN8fCzru11Nc36I/FmT21RpjJ3uZyizIdXHNJxXgcrvQAj4A7j/OyXO83rSfQK5aVAfaA4QxkQjhDODrHx5RLFX5cmgA08xTwcPRWmeOaz5Ciah8fotZIq75qHg9cj5wl8osu7qoeD0MfdQPbMnAxf5PT9mP4aDm53ZmDs3bRbG0fY69BL7nBOyWCMtCHuL6rYz8++L5E4DdmEwzTzTgYXl9u0GJ0ogGPGTnV+zuv16W5SP6SigRBZzD0i8P7dFY+NpP4IK3fskQidB82+3EUztR2bI481GvY72QsujkQuriuj8WpIib430BWQJC5sKmoLhlJ+BtXpb29RisZydF1PProxzFUpUvxuy5QQwt/bGgQxHiOpSIYre6Lcf+et7mG2/kwF8zd0uEqNeL508wlVmQU2M04JFTpJD5zTvPmuobDjZwafOgDDXyb4n47JT9w8jpowZTmQVSyUhbA5e2D9pgI60q4tHsSlsDlz7eleFGdktEuNtNfrPiPFQbApe+3rWDRnZLBLQ3cOmzXY4aqU9EJwL/z9DJ/wsqFAqFQqFQ/K/5B4+hktEK1HyqAAAAAElFTkSuQmCC',
  garden_grown: 'data:image/png;base64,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',
  palm: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADUklEQVR4nO2YP0gbURzHv2e7WCuHGIKVgnpNttZeFxWRdgslg9sRJNC4VVK30qHgaLuIdJFMHcwgEm4rxSFdWiqiQiGmLsXjakHSNETkaEtKB6+D/Z0vZ6R/vNw7yfssd8m99+79fu/3+97vPUAgEAgEAoFAIBAIBAKBQCAQCATNR1FlW1Flm/c82po5OBnpNlRRZTuWUrCQmwBvJzTNAYoq2wu5CcRSChKTQzoZSsYDwHRiGWbBkpo1h7/BMwewK6mosm0WLGk6sQwAOLCrGjkhPTuCSDSMjVefdXc/HnjiAEWVbTKQvQeALimk/6gdojvSplH7d2tl3SrVNABg+3kxl3/lTOFHk6aQBoBINNyw7XaxjOuDPc6VMHYqAIDx+DCXlPjvl1GOv1jZQD5rQu5td1aVvb//+LZ+oeOnxvbdLpZx5VJYzy1uamxbHnrgSQSYBUuivKcUoJC/2hPGXrlS12/fONTZlNg3DvXc4qZ27hzA4k6HfNYEAKRnR5CZWceYHEJ8fhQrD9fQF+7Ey+/HOkBtCD8d4cmLGqXD3dgNdEfatKXMlp5M33RWuzhnYPBRpM5gubddT6ZvasZOBV1SyNdo8DwCKA3cq0pGFucMrFpVpGdHnNBnx4mlFOSzpm9R4FkdQBMm45cyWzo9e/p8HFappmVm1hGfH0UyOoDinIEDu+qIH2twLKX4Vh94WgglJof0WEpBZmYdVqnmhPHrt9tOu71yBZ8qX7FqVU+MYRYsKZ81kc+avpXJF70c7MCuamz4Utn7u+rT3O3zWfMo5GHa1Ieu04ll24808KwSZAw9ARsNVvZL3bPx+HDDMc+dBgD1htKXwS1ofQ+i6At3YkwOAQjGhuhMKKpsr3yYaljLN9oGTz27Zd+7cy0QZwGABxFAu75Gq3geVtb3CSqqbCejA86XgLeTPP0K/AkSy/7djuM/Vfii9qfR8hHQ1DNBN/RlCBK+OoA9JgsKvmoA0d97+fgHZw3wNQKAoyh48ua93689Fd8dEDRa3gFcNAAIjg5wi4Dd0rdA1AItnwJcHGAWLGlp56OzLea5M+SmAUAwdIBrCgRBB4QG8J4Ab4QG+P1CIih7gpZPgZZ3AFcNAPjrAPdja7YK5H0+KGhFfgFWYtMO+agk3AAAAABJRU5ErkJggg==',
  doc_closed: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABTElEQVR4nO2UvUoDQRSFP8HCcl9gCYGtsrAP4E86e0kXsd8H0CqQaiVdOiWmj6ZLZWejMYKlLG63oGIksQmKD7AWMsNu3NkfiJVzqnu5zD3n3LkzoKGhoaHx37H2V41t04hEHLx+KHlWIiBOJjAadmTcaLaUItZXQRonA7Cc7cJ9MieQ5ixOOvMGPL7N6X0u8IOxrDl2PZGH/kQ5BeUEbNOI/GDM1eicqlVJ1ITDGQOABBnA3e0FX4spAPfXNxkWc64g9CdUrQqNZuuXw9NaTea9zT0OLk9kvrWzL69lWXwpAU/hC5DuEODBPQZg9+yI9+mzrHc9V57NQ6YAod6x65IUkg7hZ8u7nivzw3ZfxssLWkqAcDEadlIdbsTyOKlYNts0orxJFJpAlkMA2n3lO8/bAeUztE0jUpFm/WxpfbLOFP4HypBqaGholME3d5+N6Bq8uZ0AAAAASUVORK5CYII=',
  doc_open: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABT0lEQVR4nGNgGAWjYBQMd6AtK/AfnzwjrS25dPUQg562HcPVxx+w2sVCqQUMDAwMRw8vwyn3+d0TvGYTdIC2rMD/o4eXMfAKyTB8fveELBofYCLkAHSfEEP3tPVjiOMCREUBAwMD3Ef9XVMZ/v75xcDMwoaTLqkqJDoEiHYAzCeFZdkkqScUAkRHAcwnxNA9bf0Y4rgAySFQX1JMUG1JVSHRIUCwHKBGLvj87gmDtW0U1rKAYBRcffyB0do2amjnAnyOoEkuWOKTA2fHbJmCVy3Vc8ESnxwGHWkJOEZ2DDZA1Vwgcewug460BAMDAwPD2mt3GYK1lOF8ih0Ai8vGnl68qR0WAsFaygwMDAwMV56+YDDAYy5R1TEsK+ID1rZRcHYmvxCcPf3jOwYGBgbKqmMGBkgI6Gnb4ZRHtmA6A8N/bOIUAUJtglEwCkYBuQAAeTz9eMKkfQsAAAAASUVORK5CYII=',
  doc_stamped: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAB5UlEQVR4nO2WP2giQRSHv9yFNCInQmBhFYt0rgTrC0kVuMYuXbCXcDaCVbAUi0PYxhDsQ7qDKySVRbiQq0NY0wUS4oKVeCfXhMhe4c3cqvtnLiZN2A+WtzO/Zd6b9+YxCxEREW8dI51wgvSV13Zy3fvOprFD72Hk6Wt1WQcAlxenvtp42A9cOzQAI51wLi9OiSdTjIf9Z9kg3oUFML8TFdtsmAvzfiiVAJA7Mr8cMXl6ZPf+N91MjPera0yeHmds9bCinAHlAMbDPieFMutATtew7AGaPdVyuka+XVn43m39UC7BVanuclbj4Mc3ip2WDEbo8WSKZsOUO3+xDFj2gJyu0c3E6DbMf0ImhmZPdTFfPawoZyAUI51wRndnzvmnj87o7syZ/Lr2tGG6XysrleCqVMeyBzM7mrdu/UW7oPcwWvnMjXOUzQLILpg//bu6RrNhenZBUBD/dQYo1am0awvaSaGMBVTbLTkWFDutwHWVu8DrtMNsdwjnOV2TjzsYL5QzkG/XsAplmQlRc+G8m4lh/XUO8PXmlr3shhwvHUA8maLYacmabs/VWIxFBvayG8C0dPmAdZWuY3EhBbG1vS/fDz4k5fvxzyHActcxTDOwaez46m4Hx+B4zS9F2D9BRETEc/kDOddBkVJRvYEAAAAASUVORK5CYII=',
  card: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAEXElEQVR4nO2ZT2gUVxzHvyuJxLrG0dnaEDK6a0FKZ6G2FRURdFsPGgUlJTlK6cGQCC1oDgHx2D+H1EMhCStVRNBDKrkoNgdNDnoQQUVIPPRgUtdDqjvJUDft4q6Mh+xv8+Zl3swk+2cS9n0uw857837/f2/mLSCRSCQSiUQikUgkkpWPrilW0DoEhq4pVjb1u1WTTtA1xXpx+7jFXoPWqerommLd/Dlem8YTNW38iqSmI1LTXZko1fiad97JAx8HmkFrghJMbNuyIVD5gTsg2hwOVH5gDqC0/+TgYdvvahOqpjBdU6yJlBnSNcXq7uoYA4DpJw8TTZ/vHgOAgcGhBI1PpMyq6lZRdE2xdE2x+n86NcpedU2xLv2w33IbD1r3kiGDyCi6R1dyAH+ff2bVwUeVN4TunW/fabmNVzobylpnrJJU41TX/Jy7V84CAF6n/kZ4s4p168P4+ttfAQD8fHYtul+uHlE2B3gpyhue+28OAGAaaQCAokZQ/8F6/D+XwbHTScdnAbFjl4vvBUSdmZTr7uoYI8PdIk6GizCNtGdGuMnz0pfHlwN0TbG+3K7i0XMD7DbFR70Uwwk+IwD4Kg1eL1ZfN3l1vrTC/Cvro+dGUfDA4JDlFAU/qe5kMEHjppEGCmO3+jsBAMdOJy2SNZEyQwODQ2w2FPVi9fXCdwacaYsj+9GnwhcWr4gvywEc4c0qADj2CD4jG/55lrgwPO6ZAb4dcPG3Hpz6vs8mmMaAhShlZgyhIazxboYrakQ4DkDYLFl9SN+ylcDI9RtsBy52ZTbiTlFjDSDj3PAaJ1l1oRBu9XdSs1y0S4xcv5EQr7CAbwdEm8O4UKj37q6Osdb4psRsqBGvU5NFxdnI8SnPR1aU6m6l4pRBmRkD15K92Jifxe3x2WJPOtMW92XXkr8G7145i2/2aInMjIF6YxJ5NYZsY8uiebwBfiLrhtPz2cYW5NUY1HcmMjMGWuObEpSRfvHdA9r2RnGidR/Wht46KpbGBkTwRriGqDycMsStVxDZxhY0/PvScb307ByGb97D8IOp8jRBYKG5/PLdfgBANNZkMwCYdwIAR0d4OYDmeO0SlG1kPFtWU5PTqKtfi57kKAB/r8tLfpXkHbFzl3OtiZwh6gGimjeNNPJqbNFa7HPjT/9CPvcWvZfvA1jad8Ky36XJEX2dXwEA4p/tcJznVBpspEUOoLG8GhNm1HIizlPyx4SXI/gI8ml+ru8P/NjTbpuvqBHXciol4jy+t0ERJLwnOVpwxPx9csR8Gk8WjYqowHSuAU31WQD2U2H7uLPhBVk22aVQ9nO3pZQGADy+8ye+OHQE+VxO2NXLGXGeih08+nXEi3wYW+syABZ3/HLUuBcVP3n12j4vXh1Bx9Fdtr5QyYjzlNwDvCDley/ft2+fBYPZP0YqUeNeVP3snc+IV6aJ5g+3VC3iPIH9+UCOaNsbxfCDKQDVNXzFsGrP/SUSiUQikUgkktXNe+BgBayQ6XaYAAAAAElFTkSuQmCC',
  jug: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA20lEQVR4nGNgGAWjYBSMglEwCkYBlYC2rMB/cvQxUsvC6jBDhtZV5xmuPv5Akpks5Fo+s8CVQctAm4GBgYHh2oWrDI+evSHHKPIcwMDAwKBloM3w/vUbhudPXzIwMDAwyEmJkGUOE7kOoBYgKQSISWgwNcSmBaITDCzeJaXFUcRhUYAO0ifsJsoRREUBzHJaAKKjAJbK0UOAUkBUCFx9/IGxddV5Bg8ve6paTrQD0AErO/vAOuD3z59UcwRJxaa2rMD/6jBDgupIKZIHvCAiuTIipjAitUIaBQMKALqMP6Nl5qAoAAAAAElFTkSuQmCC',
  crate: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAiUlEQVR4nGNgGAWjYBSMglEwCkY6YCRGkbaswH9yLbj6+ANeO1iIsTzIQoFBQYqHZMsfPPvCwMDw4D8+RxB0ALJhD199JtkRhADRDmBgYGCwN5Ak2YKz997ilWci2UQqgwF3AElRcPDC84F1wGgaoAUY+mng4IXneNMGzdMAOQkTGQx4ZTQKRgEAoqopAnx2XlsAAAAASUVORK5CYII=',
  rocks: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAArklEQVR4nO2TsQ3CMBBFfyQGcAvIE3hRN+5YwC0Sg0SpswBRQpsNTMMhK7KdQ4KK/yrLit59f10AQgghhJB/p/uV2FmT5DxOa3WOOkAu3BM7a9LtegEADP0AH2L124N2uAiFlzjVxPN9AQCcjuemWxUgFwq5uNTO8phVXnWAmnDbjlTuQ3zftXZAFWCc1s6HWNwBZ03K25FmWkM/DrAn1NZd4iu/4XYHtK8nhADAE2flTdvIDNcHAAAAAElFTkSuQmCC',
  tuft: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAa0lEQVR4nGNgGAWjYBSMglEwCkbBKBgFo2CoAW1Zgf+ksAkBJlItT5xuzqAtK/CfGDYxZjKSYrl8sAjDw7VvGGyLFBkePfxMkH247z7D1ccf8NpBtAPQHcHAwMBAiE3IcrIAtdPAKBgFowAAnxtGMQozfBkAAAAASUVORK5CYII='
};
const IMG = {};
Object.keys(SPR).forEach(k => { const im = new Image(); im.src = SPR[k]; IMG[k] = im; });
const ANCH = { wall: [8, 47], wall_new: [8, 47], wall_rd: [8, 27], wall_rd_new: [8, 27], gate: [8, 47], gate_open: [8, 47] };

function blit(k, x, y){
  const im = IMG[k];
  if(!im || !im.complete || !im.naturalWidth) return;
  ctx.drawImage(im, R(x), R(y));
}
function blitA(k, x, y){ const a = ANCH[k] || [0, 0]; blit(k, x - a[0], y - a[1]); }
function blitTile(k, cx, cy, mode){
  const im = IMG[k];
  if(!im || !im.complete || !im.naturalWidth) return;
  const dx = R(cx - 32), dy = R(cy - 32);
  if(mode === 0){ ctx.drawImage(im, dx, dy); return; }
  ctx.save();
  if(mode === 1){ ctx.translate(dx + 64, dy); ctx.scale(-1, 1); }
  else if(mode === 2){ ctx.translate(dx, dy + 64); ctx.scale(1, -1); }
  else { ctx.translate(dx + 64, dy + 64); ctx.scale(-1, -1); }
  ctx.drawImage(im, 0, 0);
  ctx.restore();
}
function shadeHex(hex, f){
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.round(((n >> 16) & 255) * f));
  const g = Math.min(255, Math.round(((n >> 8) & 255) * f));
  const b = Math.min(255, Math.round((n & 255) * f));
  return 'rgb(' + r + ',' + g + ',' + b + ')';
}
function fillDiamond(cx, cy, hw, hh, color, alpha){
  ctx.globalAlpha = alpha == null ? 1 : alpha;
  ctx.fillStyle = color;
  for(let y = -hh; y <= hh; y++){
    const w = Math.round(hw * (1 - Math.abs(y) / hh));
    if(w <= 0) continue;
    ctx.fillRect(R(cx - w), R(cy + y), Math.max(1, w * 2), 1);
  }
  ctx.globalAlpha = 1;
}

let smoke = [], lastSmoke = 0, chimneyAt = [0, 0], growAt = 0;

function drawBackdrop(){
  const gx = CX, gy = CY + (curN || 10) * TH * 0.78;
  const rad = Math.max(196, Math.hypot(ART_W / 2, ART_H / 2) * 0.94);
  const grd = ctx.createRadialGradient(gx, gy, 14, gx, gy, rad);
  grd.addColorStop(0, '#4a3620');
  grd.addColorStop(.34, '#33241566');
  grd.addColorStop(.55, '#22180e');
  grd.addColorStop(1, '#0c0805');
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, ART_W, ART_H);
  for(let i = 0; i < 260; i++){
    const a = hash(i, 7), b = hash(i, 13), c = hash(i, 21);
    const px = a * ART_W, py = b * ART_H;
    const d = Math.hypot((px - gx) / 1.35, py - gy) / rad;
    if(d < 0.42) continue;
    const shade = c > .72 ? 'rgba(120,92,58,.30)' : c > .45 ? 'rgba(74,56,36,.34)' : 'rgba(30,22,14,.5)';
    ctx.fillStyle = shade;
    ctx.fillRect(R(px), R(py), 1 + Math.floor(c * 3), 1 + Math.floor(c * 2));
  }
  const fr = [[.12, .60], [.88, .61], [.24, .76], [.75, .79], [.07, .42], [.43, .86], [.29, .90], [.66, .90], [.13, .53], [.84, .53], [.05, .68], [.90, .72], [.91, .38], [.09, .38], [.52, .93], [.36, .40], [.70, .40], [.46, .66], [.58, .76]];
  const spots = fr.map(f => [Math.round(f[0] * ART_W), Math.round(f[1] * ART_H)]);
  spots.forEach((s, i) => {
    const x = s[0], y = s[1], h = hash(i, 5);
    if(h > .42){
      const w = 5 + Math.floor(h * 3), hh = 3 + Math.floor(h * 2);
      ctx.fillStyle = '#5b4630'; ctx.fillRect(x, y - hh, w, hh);
      ctx.fillStyle = '#7d6547'; ctx.fillRect(x, y - hh, w, 1);
      ctx.fillStyle = '#6d563a'; ctx.fillRect(x + 1, y - hh + 1, 2, 1);
      ctx.fillStyle = 'rgba(49,36,22,.6)'; ctx.fillRect(x, y, w + 1, 1);
      ctx.fillStyle = '#4a3826'; ctx.fillRect(x + w, y - hh + 1, 2, 2);
    } else {
      ctx.fillStyle = '#4a3a22'; ctx.fillRect(x - 1, y - 3, 3, 3);
      ctx.fillStyle = '#6b5230'; ctx.fillRect(x, y - 4, 2, 2);
      ctx.fillStyle = '#5c4628'; ctx.fillRect(x - 2, y - 2, 2, 2);
      ctx.fillStyle = '#3d3018'; ctx.fillRect(x + 1, y - 1, 2, 1);
    }
  });
}

function cliffFace(x1, y1, x2, y2, d, side){
  const n = Math.abs(x2 - x1);
  for(let i = 0; i <= n; i++){
    const t = i / n;
    const x = R(x1 + (x2 - x1) * t);
    const y0 = R(y1 + (y2 - y1) * t);
    for(let k = 0; k < d; k++){
      let c;
      if(k < 2) c = '#a9743f';
      else if(k < 5) c = '#8a5c33';
      else if(k < d - 3){
        const r = hash(Math.floor(i / 3), Math.floor(k / 3));
        c = r > .70 ? '#6d5537' : r > .36 ? '#5b4530' : '#4a3826';
        if(k % 5 === 0) c = '#3f3020';
      } else c = '#3a2a1c';
      if(side) c = shadeHex(c, .84);
      ctx.fillStyle = c;
      ctx.fillRect(x, y0 + k, 1, 1);
    }
  }
  for(let i = 0; i < 16; i++){
    const t = hash(i, 3);
    const k = 6 + Math.floor(hash(i, 7) * Math.max(2, d - 12));
    const x = R(x1 + (x2 - x1) * t);
    const y = R(y1 + (y2 - y1) * t) + k;
    const w = 2 + Math.floor(hash(i, 11) * 3);
    ctx.fillStyle = side ? '#6a5539' : '#7a6242'; ctx.fillRect(x, y, w, 2);
    ctx.fillStyle = side ? '#7c6444' : '#8d7350'; ctx.fillRect(x, y, w, 1);
    ctx.fillStyle = '#3f3020'; ctx.fillRect(x, y + 2, w, 1);
  }
}

function drawGround(N, now){
  const T = iso(0, 0), Rr = iso(N, 0), B = iso(N, N), L = iso(0, N);
  const d = 27;
  fillDiamond(B[0], B[1] + d + 7, N * TW * 0.42, 11, '#000000', .26);
  cliffFace(L[0], L[1], B[0], B[1], d, false);
  cliffFace(B[0], B[1], Rr[0], Rr[1], d, true);
  for(let s = 0; s <= 2 * (N - 1); s++){
    for(let x = 0; x < N; x++){
      const y = s - x;
      if(y < 0 || y >= N) continue;
      const p = iso(x + .5, y + .5);
      blitTile('sand', p[0], p[1], (x * 7 + y * 13) % 4);
      if(growAt && (x === N - 1 || y === N - 1)){
        const a = Math.max(0, 1 - (now - growAt) / 1400);
        if(a > 0) fillDiamond(p[0], p[1], 20, 10, '#f2c53d', a * .42);
      }
    }
  }
}

function drawPath(p0, p1, p2){
  const at = t => {
    const u = 1 - t;
    return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
            u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]];
  };
  for(let i = 0; i <= 34; i++){
    const t = i / 34, p = at(t);
    fillDiamond(p[0], p[1], 14 - Math.abs(t - .5) * 4, 6.6, '#9d7247', .85);
  }
  for(let i = 0; i <= 34; i++){
    const t = i / 34, p = at(t);
    fillDiamond(p[0], p[1], 11 - Math.abs(t - .5) * 3, 5.2, '#c69a6a', .95);
  }
  for(let i = 0; i <= 34; i++){
    const t = i / 34, p = at(t);
    fillDiamond(p[0], p[1], 7.5 - Math.abs(t - .5) * 2, 3.6, '#dcb684', .9);
  }
  for(let i = 0; i < 30; i++){
    const t = (i + .5) / 30, p = at(t);
    const side = (i % 2 ? 1 : -1);
    const h = hash(i, 17);
    ctx.fillStyle = h > .5 ? 'rgba(120,88,56,.65)' : 'rgba(228,196,150,.55)';
    ctx.fillRect(R(p[0] + side * (9 + h * 4)), R(p[1] + 1 + h * 3), 1 + (h > .7 ? 1 : 0), 1);
  }
}

function edgeRun(p1, p2, N, key, skipIdx){
  const img = IMG[key];
  if(!img || !img.complete || !img.naturalWidth) return;
  const a = ANCH[key] || [0, 0];
  const spanX = Math.abs(p2[0] - p1[0]);
  const segs = Math.ceil(spanX / 40);
  for(let i = 0; i < segs; i++){
    if(skipIdx != null && i === skipIdx) continue;
    const t = (i * 40) / spanX;
    const x = p1[0] + (p2[0] - p1[0]) * t;
    const y = p1[1] + (p2[1] - p1[1]) * t;
    const w = Math.min(40, spanX - i * 40);
    if(w >= 40) ctx.drawImage(img, R(x - a[0]), R(y - a[1]));
    else ctx.drawImage(img, 8, 15, w, 36, R(x - a[0] + 8), R(y - a[1] + 15), w, 36);
  }
}
function drawWalls(N, front){
  const T = iso(0, 0), Rr = iso(N, 0), B = iso(N, N), L = iso(0, N);
  const nw = (S.landUsed || 0) > 0;
  const keyUp = nw ? 'wall_new' : 'wall';
  const keyRd = nw ? 'wall_rd_new' : 'wall_rd';
  const segs = Math.max(1, Math.round(N / 2));
  const gateIdx = segs >= 3 ? 1 : (segs >= 2 ? 1 : 0);
  if(!front){
    edgeRun(T, Rr, N, keyRd);            // الضهر اليمين
    edgeRun(L, T, N, keyUp);             // الضهر الشمال
  } else {
    edgeRun(L, B, N, keyRd);             // الوش الشمال
    edgeRun(B, Rr, N, keyUp, gateIdx);   // الوش اليمين (فيه البوابة)
    const gx = B[0] + (Rr[0] - B[0]) * (gateIdx / segs);
    const gy = B[1] + (Rr[1] - B[1]) * (gateIdx / segs);
    blitA(nw ? 'gate_open' : 'gate', gx, gy);
  }
}

const HOUSE_AT = [1.30, 1.30], WELL_AT = [1.55, 3.35], JAR_AT = [2.35, 2.55], CRATE_AT = [2.85, 1.55];
const PALM1_AT = [7.95, 1.75], PALM2_AT = [6.85, 0.95], GARDEN_AT = [6.10, 2.45];
const ROCKS_AT = [1.10, 7.15], TUFT1_AT = [4.85, 6.15], TUFT2_AT = [3.05, 6.85], DOC_AT = [5.05, 5.55];

function place(key, at, ax, ay){
  const p = iso(at[0], at[1]);
  blit(key, p[0] - ax, p[1] - ay);
  return p;
}

function buildLayer(N){
  layer.width = ART_W; layer.height = ART_H;
  ctx = layer.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const now = performance.now();
  curN = N;
  drawBackdrop();
  drawGround(N, now);
  drawWalls(N, false);
  const hp = place((S.landUsed || 0) > 0 ? 'house_up' : 'house', HOUSE_AT, 32, 49);
  chimneyAt = [hp[0] - 12, hp[1] - 43];
  const doorP = [hp[0] - 32 + 42, hp[1] - 49 + 57];
  const Rr = iso(N, 0), B = iso(N, N);
  const segs = Math.max(1, Math.round(N / 2));
  const gi = segs >= 3 ? 1 : (segs >= 2 ? 1 : 0);
  const gx0 = B[0] + (Rr[0] - B[0]) * (gi / segs), gy0 = B[1] + (Rr[1] - B[1]) * (gi / segs);
  const gp = [gx0 + 24, gy0 - 12];
  const T2 = iso(0, 0), L2 = iso(0, N);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(R(T2[0]), R(T2[1])); ctx.lineTo(R(Rr[0]), R(Rr[1]));
  ctx.lineTo(R(B[0]), R(B[1])); ctx.lineTo(R(L2[0]), R(L2[1]));
  ctx.closePath(); ctx.clip();
  drawPath(doorP, [(doorP[0] + gp[0]) / 2 + 6, (doorP[1] + gp[1]) / 2 - 8], gp);
  ctx.restore();
  place('palm', PALM2_AT, 32, 60);
  place('crate', CRATE_AT, 16, 26);
  place(S.res.water > 0 ? 'well_water' : 'well_dry', WELL_AT, 16, 22);
  place('jug', JAR_AT, 16, 27);
  place('palm', PALM1_AT, 32, 60);
  place('rocks', ROCKS_AT, 17, 24);
  place('tuft', TUFT2_AT, 16, 24);
  place('tuft', TUFT1_AT, 16, 24);
  place('tuft', [0.75, 2.15], 16, 24);
  place('tuft', [5.55, 7.85], 16, 24);
  place('tuft', [8.35, 5.95], 16, 24);
  place('rocks', [4.55, 8.35], 17, 24);
  place('rocks', [8.75, 4.15], 17, 24);
  const gd = iso(GARDEN_AT[0], GARDEN_AT[1]);
  fillDiamond(gd[0], gd[1] + 2, 36, 18, '#d3a870', .45);
  fillDiamond(gd[0], gd[1] + 2, 30, 15, '#bd8e5c', .40);
  place(S.res.food > 0 ? 'garden_grown' : 'garden_dry', GARDEN_AT, 32, 40);
  drawWalls(N, true);
  ctx = mainCtx;
}

let docHit = null;
function drawDoc(p, t, alive){
  const [x, y] = p;
  if(!alive){ docHit = null; return; }
  const pulse = .5 + .5 * Math.sin(t / 420);
  ctx.save();
  ctx.strokeStyle = 'rgba(242,197,61,' + (.22 + .38 * pulse).toFixed(2) + ')';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.ellipse(x, y + 3, 17 + pulse * 5, 8 + pulse * 2.5, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
  blit('doc_closed', x - 16, y - 17);
  const bob = Math.sin(t / 330) * 1.8;
  const ay = y - 27 + bob;
  ctx.fillStyle = '#f2c53d';
  ctx.beginPath();
  ctx.moveTo(R(x - 3), R(ay)); ctx.lineTo(R(x + 3), R(ay)); ctx.lineTo(R(x), R(ay + 4));
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(242,197,61,.8)';
  ctx.fillRect(R(x), R(ay - 6), 1, 6);
  docHit = { x: x - 22, y: y - 30, w: 44, h: 38 };
}

function updateSmoke(dt, now){
  if(now - lastSmoke > 240 && smoke.length < 18){
    lastSmoke = now;
    smoke.push({ x: chimneyAt[0] + rand(-1, 1), y: chimneyAt[1], s: rand(1.5, 3), life: 0, max: rand(2400, 3600), sway: rand(.5, 1.4) });
  }
  for(const p of smoke){ p.life += dt; p.y -= dt * 0.008; p.x += Math.sin(p.life / 420 + p.sway) * 0.05; }
  smoke = smoke.filter(p => p.life < p.max);
}
function drawSmoke(){
  for(const p of smoke){
    const a = Math.max(0, 1 - p.life / p.max);
    ctx.fillStyle = 'rgba(228,216,198,' + (a * 0.34).toFixed(3) + ')';
    const s = p.s + p.life / 2200;
    ctx.fillRect(R(p.x - s / 2), R(p.y - s / 2), Math.max(1, R(s)), Math.max(1, R(s)));
  }
}

function syncArt(N){
  const w = Math.max(224, N * TW + 12);
  const h = CY + N * 2 * TH + 46;
  if(w !== ART_W || h !== ART_H){
    ART_W = w; ART_H = h; CX = ART_W / 2;
    art.width = ART_W; art.height = ART_H;
    mainCtx.imageSmoothingEnabled = false;
    layerKey = '';
    if(typeof resize === 'function') resize();
  }
}
function drawScene(t){
  const now = t;
  const N = gridSize();
  syncArt(N);
  const key = [N, S.res.water > 0 ? 1 : 0, S.res.food > 0 ? 1 : 0, S.landUsed || 0].join('|');
  if(key !== layerKey){ buildLayer(N); layerKey = key; }
  ctx = mainCtx;
  ctx.clearRect(0, 0, ART_W, ART_H);
  ctx.drawImage(layer, 0, 0);
  updateSmoke(16, now);
  drawSmoke();
  drawDoc(iso(DOC_AT[0], DOC_AT[1]), now, !docStamped('u1-l1-c1'));
}

const cv = $('#scene'), g = cv.getContext('2d');
let dpr = 1, cw = 0, ch = 0, baseScale = 1, scale = 1, zoom = 1, panX = 0, panY = 0, ox = 0, oy = 0;

function layout(){
  scale = baseScale * zoom;
  ox = (cw - ART_W * scale) / 2 + panX;
  oy = (ch - ART_H * scale) / 2 + panY;
}
function clampPan(){
  const w = ART_W * scale, h = ART_H * scale;
  const mx = Math.max(0, (w - cw) / 2) + 26;
  const my = Math.max(0, (h - ch) / 2) + 26;
  panX = clamp(panX, -mx, mx);
  panY = clamp(panY, -my, my);
}
function resize(){
  const r = cv.getBoundingClientRect();
  dpr = Math.min(2, window.devicePixelRatio || 1);
  cw = Math.max(1, r.width); ch = Math.max(1, r.height);
  cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr);
  baseScale = Math.min(cw / ART_W, ch / ART_H) * 0.98;
  layout(); clampPan(); layout();
}
window.addEventListener('resize', resize);
window.addEventListener('orientationchange', () => setTimeout(resize, 200));

function setZoom(z, px, py){
  z = clamp(z, 1, 2.4);
  const old = scale;
  const ax = (px - ox) / old, ay = (py - oy) / old;
  zoom = z; scale = baseScale * zoom;
  panX = px - ax * scale - (cw - ART_W * scale) / 2;
  panY = py - ay * scale - (ch - ART_H * scale) / 2;
  clampPan(); layout();
}

let pts = new Map(), pinchStart = null, tapInfo = null;
cv.addEventListener('pointerdown', e => {
  try{ cv.setPointerCapture(e.pointerId); }catch(err){}
  pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if(pts.size === 1){
    tapInfo = { x: e.clientX, y: e.clientY, t: performance.now(), moved: 0 };
    pinchStart = null;
  } else if(pts.size === 2){
    const [a, b] = [...pts.values()];
    pinchStart = { d: Math.hypot(a.x - b.x, a.y - b.y), zoom, mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } };
    tapInfo = null;
  }
});
cv.addEventListener('pointermove', e => {
  if(!pts.has(e.pointerId)) return;
  const prev = pts.get(e.pointerId);
  const nx = e.clientX, ny = e.clientY;
  pts.set(e.pointerId, { x: nx, y: ny });
  if(pts.size >= 2 && pinchStart){
    const [a, b] = [...pts.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    const rect = cv.getBoundingClientRect();
    setZoom(pinchStart.zoom * (d / pinchStart.d), pinchStart.mid.x - rect.left, pinchStart.mid.y - rect.top);
  } else if(pts.size === 1){
    panX += nx - prev.x; panY += ny - prev.y;
    if(tapInfo) tapInfo.moved += Math.hypot(nx - prev.x, ny - prev.y);
    clampPan(); layout();
  }
});
function endPointer(e){
  pts.delete(e.pointerId);
  if(pts.size < 2) pinchStart = null;
  if(tapInfo && pts.size === 0){
    const dt = performance.now() - tapInfo.t;
    if(tapInfo.moved < 12 && dt < 500) handleTap(e.clientX, e.clientY);
    tapInfo = null;
  }
}
cv.addEventListener('pointerup', endPointer);
cv.addEventListener('pointercancel', endPointer);

function handleTap(cx0, cy0){
  const rect = cv.getBoundingClientRect();
  const ax = (cx0 - rect.left - ox) / scale, ay = (cy0 - rect.top - oy) / scale;
  if(docHit && ax >= docHit.x && ax <= docHit.x + docHit.w && ay >= docHit.y && ay <= docHit.y + docHit.h){
    openDocument();
  }
}
$('#zin').onclick = () => setZoom(zoom * 1.35, cw / 2, ch / 2);
$('#zout').onclick = () => setZoom(zoom / 1.35, cw / 2, ch / 2);

function frame(now){
  if(document.body.dataset.screen !== 'city'){ requestAnimationFrame(frame); return; }
  drawScene(now);
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, cw, ch);
  g.imageSmoothingEnabled = false;
  g.drawImage(art, ox, oy, ART_W * scale, ART_H * scale);
  placeTip();
  requestAnimationFrame(frame);
}
function placeTip(){
  const tip = $('#docTip');
  if(docStamped('u1-l1-c1') || !docHit){ tip.style.opacity = 0; return; }
  tip.style.opacity = 1;
  const x = ox + (docHit.x + 4) * scale;
  const y = oy + (docHit.y + docHit.h / 2) * scale;
  const w = tip.offsetWidth || 110, h = tip.offsetHeight || 20;
  let left = x - 8;
  if(left - w < 6) left = x + 8 + w;
  left = clamp(left, w + 6, cw - 6);
  const top = clamp(y, h / 2 + 6, ch - h / 2 - 6);
  tip.style.left = left + 'px';
  tip.style.top = top + 'px';
}




/* طبقة المحتوى: الأصل مدمج في الملف، وتعديلات المحرر بتتقرا فوقه من الجهاز */
const CONTENT = (function(){
  let base = {};
  try{ base = JSON.parse($('#gameContent').textContent); }catch(e){ base = {}; }
  try{
    const raw = localStorage.getItem('madina_content_v2');
    if(raw){
      const o = JSON.parse(raw);
      if(o && typeof o === 'object') Object.keys(o).forEach(k => { base[k] = o[k]; });
    }
  }catch(e){}
  return base;
})();
const DOCS = CONTENT.documents;
const DOCBY = {};
DOCS.forEach(d => { DOCBY[d.id] = d; });
const CITIES = CONTENT.cities;
const CITY = {};
CITIES.forEach(c => { CITY[c.id] = c; });

const ERAS = (CONTENT.timeline && CONTENT.timeline.eras) || [];
const ERA = {}; ERAS.forEach(e => { ERA[e.id] = e; });
function curEra(){ return ERA[S.era] || ERAS[0] || null; }
function eraOfCity(cid){ return ERAS.find(e => (e.cities || []).indexOf(cid) >= 0) || null; }
function eraCities(e){ e = e || curEra(); if(!e) return CITIES; return (e.cities || []).map(id => CITY[id]).filter(Boolean); }
function eraDocs(e){ e = e || curEra(); if(!e) return curriculumDocs(); return curriculumDocs().filter(d => (e.tabs || []).indexOf(d.cat) >= 0); }
function eraStats(e){
  const ds = eraDocs(e);
  return { total: ds.length, owned: ds.filter(d => S.owned[d.id]).length,
           stamped: ds.filter(d => S.stamped[d.id]).length, left: ds.filter(d => !S.stamped[d.id]).length };
}

function eraUnlocked(e){ e = e || curEra(); if(!e) return false; const s = eraStats(e); return s.total > 0 && s.stamped >= s.total; }
function eraMysteryDone(e){ return !!(e && S.eraMystery && S.eraMystery[e.id]); }
function setEra(id){
  const e = ERA[id]; if(!e) return;
  if(!e.open){ toast('العصر ده لسه مش مبني — قريب', 'bad'); return; }
  if(S.era === id) return;
  S.era = id; const first = eraCities(e)[0]; S.sel = first ? first.id : null;
  save(); mapBuilt = false; renderMap();
  toast('رحت لـ' + e.name, 'good');
}
function jumpEraDocs(e){
  e = e || curEra(); if(!e) return;
  const t = (e.tabs || [])[0];
  if(t){ curTab = t; curBook = null; }
  showScreen('curriculum'); renderCurriculum(true);
}
function renderTimeline(){
  const strip = $('#tlStrip'); if(!strip) return;
  strip.innerHTML = '';
  ERAS.forEach(e => {
    const s = eraStats(e);
    const done = e.open && s.total > 0 && s.stamped >= s.total;
    const b = document.createElement('button');
    b.className = 'tlchip' + (e.id === S.era ? ' on' : '') + (done ? ' done' : '') + (!e.open ? ' soon' : '');
    const ico = document.createElement('span'); ico.className = 'tlico';
    try{ ico.appendChild(iconImg(e.icon || 'book', 16)); }catch(_){}
    const tx = document.createElement('span'); tx.className = 'tltxt';
    const t1 = document.createElement('b'); t1.textContent = e.name;
    const t2 = document.createElement('i');
    t2.textContent = !e.open ? (e.sub || 'قريب') : (s.total ? (ar(s.stamped) + ' من ' + ar(s.total) + ' وثيقة مختمة') : 'مفيش وثائق');
    tx.appendChild(t1); tx.appendChild(t2);
    const st = document.createElement('span'); st.className = 'tlst';
    st.textContent = !e.open ? 'قريب' : done ? 'خلص ✓' : (s.left ? 'ناقص ' + ar(s.left) : 'لسه');
    b.appendChild(ico); b.appendChild(tx); b.appendChild(st);
    b.onclick = () => setEra(e.id);
    strip.appendChild(b);
  });
  const on = strip.querySelector('.tlchip.on');
  if(on && on.scrollIntoView){ try{ on.scrollIntoView({ block: 'nearest', inline: 'center' }); }catch(_){} }
}
function cardLabels(a, b, c, d){
  const els = document.querySelectorAll('#mcard .lines .ln span:first-child');
  const arr = [a, b, c, d];
  for(let i = 0; i < els.length; i++){ if(arr[i]) els[i].textContent = arr[i]; }
}

function mysteryCard(e){
  cardLabels('المفتاح', 'الوثائق المختمة', 'الباقي', 'التقدم');
  const mc = e && e.mystery;
  const s = eraStats(e), done = eraMysteryDone(e), ready = eraUnlocked(e);
  $('#mcName').innerHTML = (mc ? mc.name : 'حاجة مجهولة') + '<small>مجهولة في ' + e.name + '</small>';
  const stEl = $('#mcState');
  stEl.className = 'st' + (done ? ' open' : ready ? '' : ' locked');
  stEl.textContent = done ? 'اتفتحت ✓' : ready ? 'جاهزة تتفتح' : 'مقفولة';
  $('#mcNeed').textContent = 'الختم';
  $('#mcHave').textContent = ar(s.stamped) + ' من ' + ar(s.total) + ' وثيقة';
  $('#mcCost').textContent = ready || done ? 'اتفتحت بالختم' : 'ناقص ' + ar(s.left) + ' وثيقة';
  const pips = $('#mcPips'); pips.innerHTML = '';
  for(let i = 0; i < Math.max(6, s.total); i++){
    const p = document.createElement('span');
    p.className = 'pip' + (i < s.stamped ? ' on' : '');
    pips.appendChild(p);
  }
  const btn = $('#mcBtn');
  btn.hidden = false; btn.disabled = false;
  if(done){ btn.textContent = 'شوف وثائق العصر'; btn.onclick = () => jumpEraDocs(e); }
  else if(ready){ btn.textContent = 'افتح ' + (mc ? mc.name : 'الحاجة المجهولة'); btn.onclick = () => claimMystery(e); }
  else { btn.textContent = 'ناقصك ' + ar(s.left) + ' وثيقة — شوف وثائق العصر'; btn.onclick = () => jumpEraDocs(e); }
}
async function claimMystery(e){
  if(!e || !e.mystery || eraMysteryDone(e)) return;
  if(!eraUnlocked(e)){ toast('لسه ناقصك وثائق مختمة في العصر ده', 'bad'); return; }
  const gold = e.mystery.gold || 5;
  S.eraMystery[e.id] = 1;
  S.res.gold += gold;
  save(); renderTop(); renderMap();
  await stamp('اتفتحت ' + (e.mystery.name || 'الحاجة المجهولة'), e.name + ' · ختمت كل وثائق العصر · +' + ar(gold) + ' ذهب');
  toast('ختمت ' + e.name + ' — ' + (e.mystery.name || '') + ' اتفتحت · +' + ar(gold) + ' ذهب', 'good');
  renderMap();
}
const cityDoc = c => DOCBY[c.doc] || null;
const curriculumDocs = () => DOCS.filter(d => d.origin === 'curriculum');
const isStamped = id => !!(S && S.stamped && S.stamped[id]);
function docStamped(id){ return isStamped(id); }
let DOC = null;        // الوثيقة المفتوحة دلوقتي
let PENDING_CARD = null;

const STORE = 'madina-city-v1';

/* ================= الوقت: مصدر واحد ================= */
let TIME_OFFSET = 0;                                  // بيتظبط من وقت السيرفر لما يبقى فيه سيرفر
const now = () => Date.now() + TIME_OFFSET;
const setServerTime = ts => { TIME_OFFSET = (Number(ts) || 0) - Date.now(); };

/* ================= أرقام اللعب كلها هنا ================= */
const BALANCE = {
  poolCount: 3,
  growMs: { q2: 30 * 60 * 1000, q3: 2 * 60 * 60 * 1000, q4: 4 * 60 * 60 * 1000, legend: 8 * 60 * 60 * 1000 },
  harvest: { gold: 12, wood: 3, stone: 2, iron: 1, rareCardChance: 0.10 },
  wrong: { rewardCut: 0.40, waitMs: 10 * 60 * 1000 }
};
function growMsFor(d){
  const q = (d && d.questions ? d.questions.length : 0);
  if(rarityOfDoc(d) === 'legend') return BALANCE.growMs.legend;
  if(q >= 4) return BALANCE.growMs.q4;
  if(q === 3) return BALANCE.growMs.q3;
  return BALANCE.growMs.q2;
}
const HP_MAX = 100, HP_MS = 3*60*1000, HP_AMT = 1;
const EN_MAX = 10,  EN_MS = 3*60*1000;       // طاقة واحدة بس: ١٠ كحد أقصى، واحدة كل ٣ دقايق
const TRAVEL_COST = 2;                       // السفر بياكل ٢ طاقة
const TRY_COST = 1;                          // كل محاولة إجابة في عالم المدن بياكل ١ طاقة

function freshState(){
  const res = { health: 100, energy: 6, pop: 3, gold: 20, iron: 0, wood: 0, food: 0, brick: 0, water: 0, land: 1 };
  const cities = {};
  CITIES.forEach(c => { cities[c.id] = { open: !!c.startOpen, correct: 0, ok: null }; });
  const owned = {};
  DOCS.forEach(d => { if(d.owned) owned[d.id] = true; });
  return {
    v: 2, res, landUsed: 0, bag: [], docs: 0, owned, stamped: {}, opened: {}, entered: {}, deals: 0,
    auction: { round: -1, bids: {} },
    cardLv: {},
    mastery: {}, ans: {},
    battles: {}, timings: {},
    metrics: { focus: { answered:0, correct:0, rushedRight:0, rushedWrong:0, waited:0, lieAutoRight:0, lieAutoWrong:0, prideRight:0, prideWrong:0, envyRight:0, envyWrong:0 }, attention: { noiseRight:0, noiseWrong:0, hideRight:0, hideWrong:0 } },
    best: {},
    cards: {},
    cities, current: 'cairo', sel: 'cairo',
    settings: { motion: false, haptic: true },
    hpTs: now(), enTs: now(), seen: {},
    era: null, eraMystery: {}
  };
}
let S = freshState();

function load(){
  try{
    const raw = localStorage.getItem(STORE);
    if(!raw) return;
    const parsed = JSON.parse(raw);
    const wrapped = (parsed && parsed.state) ? parsed : { schemaVersion: 0, updatedAt: 0, state: parsed };
    const p = migrate(wrapped.schemaVersion || 0, SAVE_VERSION, wrapped.state);
    if(!p || !p.res) return;
    const base = freshState();
    const m = Object.assign(base, p);
    m.v = 2;
    m.owned = Object.assign({}, p.owned || {});
    DOCS.forEach(d => { if(d.owned) m.owned[d.id] = true; });
    m.stamped = Object.assign({}, p.stamped || {});
    m.opened = Object.assign({}, p.opened || {});
    m.entered = Object.assign({}, p.entered || {});
    m.auction = Object.assign({ round: -1, bids: {} }, p.auction || {});
    m.cardLv = Object.assign({}, p.cardLv || {});
    m.cards = Object.assign({}, p.cards || {});
    m.eraMystery = Object.assign({}, p.eraMystery || {});
    if(p.era && ERA[p.era]) m.era = p.era;
    Object.keys(m.stamped).forEach(id => { m.entered[id] = true; });
    Object.keys(m.opened).forEach(id => { m.entered[id] = true; });
    if(p.v === 1 && p.docStamped){ m.stamped['u1-l1-c1'] = true; m.owned['u1-l1-c1'] = true; }
    Object.keys(base.res).forEach(k => { if(typeof m.res[k] !== 'number') m.res[k] = base.res[k]; });
    CITIES.forEach(c => {
      const st = (p.cities && p.cities[c.id]) || {};
      m.cities[c.id] = { open: !!st.open || !!c.startOpen, correct: st.correct || 0, ok: Array.isArray(st.ok) ? st.ok : null };
    });
    delete m.attempts;
    m.settings = Object.assign({ motion: false, haptic: true }, p.settings || {});
    if(typeof m.deals !== 'number') m.deals = 0;
    S = m;
  }catch(e){  }
}
/* ================= طبقة الحفظ الوحيدة ================= */
const SAVE_VERSION = 1;
function migrate(from, to, state){ return state; }          // هجرات النسخ القديمة بتحصل هنا لوحدها
function save(){
  try{ localStorage.setItem(STORE, JSON.stringify({ schemaVersion: SAVE_VERSION, updatedAt: now(), state: S })); }catch(e){}
}
function storeSize(){ try{ return (localStorage.getItem(STORE) || '').length; }catch(e){ return 0; } }
function storeClear(){ try{ localStorage.removeItem(STORE); }catch(e){} }

function refillHP(){
  const t0 = now();
  if(S.res.health >= HP_MAX){ S.hpTs = t0; return; }
  const t = Math.floor((t0 - S.hpTs) / HP_MS);
  if(t > 0){ S.res.health = Math.min(HP_MAX, S.res.health + t*HP_AMT); S.hpTs += t*HP_MS; }
}
function refillEN(){
  const t0 = now();
  if(S.res.energy >= EN_MAX){ S.enTs = t0; return; }
  const t = Math.floor((t0 - S.enTs) / EN_MS);
  if(t > 0){ S.res.energy = Math.min(EN_MAX, S.res.energy + t); S.enTs += t*EN_MS; }
}
function tickAll(){ refillHP(); refillEN(); }

function leftMs(anchor, ms){
  if(!anchor) return 0;
  return Math.max(0, ms - ((now() - anchor) % ms));
}
function fmtDur(ms){
  const m = Math.ceil(ms / 60000);
  if(m <= 1) return 'أقل من دقيقة';
  if(m < 60) return m === 2 ? 'دقيقتين' : ar(m) + (m <= 10 ? ' دقايق' : ' دقيقة');
  const h = Math.floor(m / 60), r = m % 60;
  return h === 2 ? 'ساعتين' + (r ? ' و' + ar(r) + ' دقيقة' : '') : ar(h) + (h === 1 ? ' ساعة' : h <= 10 ? ' ساعات' : ' ساعة') + (r ? ' و' + ar(r) + ' دقيقة' : '');
}
const openCount = () => CITIES.filter(c => S.cities[c.id].open).length;
function arCount(n, one, two, few){
  if(n === 1) return one;
  if(n === 2) return two;
  return ar(n) + ' ' + few;
}
const feddans = () => 1 + (S.landUsed || 0);            // الفدان = ١٠×١٠ بلاطة
const plots = () => feddans();
const gridSize = () => Math.max(10, Math.round(10 * Math.sqrt(feddans())));  // كل فدان بيوسّع الأرض بنفس المساحة

const ICON_PAL = {
  d:'#4a2f16', m:'#a9743a', l:'#d9a05b',
  b:'#2f5f9e', c:'#6fb6e6', w:'#cfe9f7',
  g:'#4e7d33', n:'#86b552', y:'#f2c53d', o:'#c08a1c',
  s:'#8a8272', t:'#5c564a', u:'#b3ab98',
  k:'#e0b48a', r:'#b06a4a', v:'#d1483a',
  e:'#f0e2c0', h:'#b9a06a', j:'#6b5527', q:'#7a3b22'
};
const ICONS = {
  land:  ['...mm...','..mllm..','.mllllm.','mllllllm','.mllllm.','..mllm..','...mm...','........'],
  water: ['...cc...','..cwwc..','.cwwwwc.','cwwwwwwc','cwwwwwwc','.cwwwwc.','..cbbc..','...bb...'],
  food:  ['...n....','..ngn...','.ngngn..','ngngngn.','.ngngn..','..ngn...','...g....','...g....'],
  energy:['....yy..','...yy...','..yy....','.yyyyy..','...yy...','..yy....','.yy.....','y.......'],
  mat:   ['..uuuu..','.ussstu.','ussssstu','ussssstu','.ussstu.','..tttu..','..tttt..','...tt...'],
  gold:  ['..oooo..','.oyyyyo.','oywwyyyo','oywyyyyo','oyyyyyyo','.oyyyyo.','..oooo..','........'],
  people:['..kkk...','.kkkkk..','.kkkkk..','..kkk...','.rrrrr..','rrrrrrr.','rrrrrrr.','.rr.rr..'],
  health:['.vv.vv..','vvvvvvv.','vvvvvvv.','.vvvvv..','..vvv...','...v....','........','........'],
  science:['..eeee..','.ehhhhe.','.ehjjeh.','.ehhhhe.','.ehjjeh.','.ehhhhe.','..eeee..','........'],
  iron:  ['..uuuu..','.ussssu.','usssttsu','usssstsu','.ussstu.','..tttt..','..tttt..','...tt...'],
  wood:  ['..mll...','.mllll..','.mllll..','..mll...','..mlll..','...mll..','...mlll.','....ml..'],
  brick: ['rrrrrrrr','q..q..q.','rrrrrrrr','.q..q..q','rrrrrrrr','q..q..q.','rrrrrrrr','........'],
  book:  ['........','.mmmmmm.','.mllllm.','.mlyyym.','.mllllm.','.mlyyym.','.mmmmmm.','........'],
  math:  ['........','...yy...','...yy...','.yyyyyy.','.yyyyyy.','...yy...','...yy...','........'],
  din:   ['..yyyy..','.yyyyy..','yyyyy...','yyyy....','yyyy....','yyyyy...','.yyyyy..','..yyyy..'],
  hist:  ['.uuuuuu.','..ussu..','..ussu..','..ussu..','..ussu..','.uuuuuu.','.tttttt.','........'],
  geo:   ['..cccc..','.cggccc.','ccgggccc','ccggcccc','cccggccc','ccccggcc','.cccccc.','..cccc..'],
  sci:   ['..ssss..','...ss...','...ss...','..sccs..','.sccccs.','.sccccs.','..ssss..','........'],
  tech:  ['..u..u..','.uuuuuu.','.ussssu.','.us..su.','.us..su.','.ussssu.','.uuuuuu.','..u..u..'],
  fun:   ['...y....','...y....','..yyy...','yyyyyyy.','.yyyyy..','..yyy...','.yy.yy..','........'],
  fiqh:  ['.eeeeee.','e.jjjj.e','e.jyyj.e','e.jjjj.e','e.jyyj.e','e.jjjj.e','.eeeeee.','........']
};
const ICON_IMG = {"hands": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABQ0lEQVR4nGNgGOmAkRTFJgp8/6ntAKaBtJxoB8AsX1DhQn8HoFtObUfgdQAun1PTESxUMwkK9u1egiHm5BpDvAPISWzYLMUlj+4YFAegW05MUBOyHJt6ZEfAywFyUnpCxx6GJBclDPGY8ia8+jAcQEk2k3NOIFkPsgOILohg4NCZe3BMjuUMDKjRRnIusDPBDHJKAAslwb+ksw6rOKE0gOIAkm0l0yKqOeDQmXsIBzhTbP8gSAOUaB7wNGBnokRxOUBRGmBgoDwdwB2Q0LGHqKw4qNIAAwMkOFEqpFfdJOknuSjG5Qgn1xiiLd+3VB+7AxI69pBkMbJ6UqtlGMCIAjnd1wQ1OUVfxC4hVkpUKCDrZ0RuhCAHDamOILUpBgNUSQOUABQH4AxaNIBNHbpvifE9AwNaFFADoLf56O4AUsGApwEAUdZy2r/dWRUAAAAASUVORK5CYII=", "heart": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACeklEQVR4nO1V30sUURT+NnqQLZVWTetFhCAQcdBCCANLwTJaLBEDCSIIQiz/Cp8VzB6CIIIIAvshhdVCrgWu0oIxEcVCZIuxu7OzM5s9RA/NvT3UHOc27u6dEX3aDw7MzDnnft85c+ZMAD7RGqzg9vX7n78Cfs/Z5TcRANSx4a2k+xdA1TMm3u+EAJtMHRnCtzUN6sjQlkR4endEfnUQyZROzxsP1kG5NQPA+zxIBxP5lfNYTedc/qYDtVBuP/YsQiqQyC+fw+eMm9zGoYZaKHeeeBJRMojIL4WRyBglDzzcUAPl7lNpEUUDiPziWXzUSpPbaK6vgXLvmZSIgk4iH+7DB82UJrfRUh+Ccv95SRGbOoj8wimoWRONo9cFf/LmDSkRyv4QlAcvi4pwPSTywV6s6Caaro2h+kQf+dcX/la1Oj0lJaK9LgRlJlJQhLCIiHygB3EtB4sxcC7uF845OOewGJOyuJaDOtAjnO/Ebhd5fzeWHe+cA8hH51yVWUx+8S1rJtT+biiz82gNVnBnJ4QOqOEuxLIGGGNkickJgHPBEpMTQoyMxbIG1HCXS1zAWf3KmeOIGevSlXnFvGbg0dcUgI15IAFvezuxZG4fuY1joWp0RBZJAM3A739Ds90Y//RFuCcBlmWB7YAAxkWOjQ5Y3NNk+xbwX430FZx8E8eRqj3S37fFGKK66Tl+LqW5BdgDYXdBxhZy3/EiraO9cq90jt3ggnvg9NI7tFUGS1by2sgjktF95zgh7GZ7H8webcFUMoXOfVVC8GL+BwDglW5SJX5yCgpwigCAh23NmF5Lky+ay9O18yA/OQUFbHaoE8X+7X5yyiijjD8VxjB13D+FfAAAAABJRU5ErkJggg==", "bolt": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACdElEQVR4nMWWz0tUURTHP0lJILhz2cZqYf0DoYtAKIgW7YJaGC2ifyEi29SiFlEQUlIZpjNlWOo0KBQNZF2TwIgoMm1EhPwxjunYzETD3HdbvOm+ZGacd+887MCFO/fdc87nfO99Zx78Z9sWZLDmxlr1dz42k/MVuybo5CJ+0cgvMAA3+XnCN15uPYAnfZ6Om2JrAbT0U0/pvTYK+D//QADc5P3I1TQ4jrFvVQCe9IrZ72lu3X63dQCe9H3kVzKIkbuAmfxVAQCI+BnyySwohbKQ3xpASy9bUUoVhh2AcSf0Gk4bucWDAMzNZ5mOr+k9l8+1F/mVOxojAJ18+iS5pdYNz2obdrqTmuEiv5a94bIA200AAMTkcX68WaBuj9qw/jvxC4DMtwW9NhBboKtnctN4vgG8c5fU7T4BShXtSU+FNvxWjrtnszfD1yXU0n88RlIsuclLDOVIPQZi89wPfa0Y27cC4v1REiJBfdMpVInq17906/ngqwTdj+JA5b5QEeBf6ZUjSX3u0s/q953Wc+VIz6nQE/w0JV8KiPFDdF4tvkxtTS5b6pMHNTSa5EH/rJ+w/gFaDrwouX62fQfZZA6nUH3k9Qo9T+YA/y25IkCpQM2NterClUvgOKx+6NTrykB63wDl7MjhBrLJnD77iFglNDhvHMcaAOWQnOgA4NnYGuHIImD+b2gPsHxPS+6n4QQGoF/LfB4lJdG36zwcXjYNYw8AIIb2MzORIjr+k76RFcCuerD9IJFu9SYNp5zZ3QEpiY6v8/h5yjavNiMFvPOXOnk11RsDAIjeXVy/kwgkuRUAMk9/LFNtXm1Wn2QQTPUAfwCCoEkoAni5JgAAAABJRU5ErkJggg==", "gold": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADZUlEQVR4nO2XXWgUVxTHf4pG0KSkYK34EK1Qgob4gVtJshK1rX0wYF+sFkWxBUGffFCEELGCD2sk+FAooqItqZWWGLApMQQipks2WU3W2KiIClFjvoya+hlNnHuvD3dnkt2Zm50tQl9ylgOTu2f+/985d7g7gYmYiIn4n2NSOsVF8zNUqprmzpG0NH0VjzWONBca64JFLWmDpCyyzSPhAgC62p4ba3MCH2iQ4qhvCGNBQteNn3Gv7UUqLSfmBbIIrmp1/h4PZMp4QpGGZQB0XnrmrJ34tdNYv33LfKfevjf4ZWxcWE8yZ+z1S7lz5SUAp36763wfOvud657S9T87199v/gSA2uZnVP01AJin4Fp0zGsXc6tdm//y+31t/MdWAPpb+l1Cswtna5CNlQBs+3YuALlLMwmW/GOE8ASI/LmIm1e1eWVVlzY/s4kRsdOpe9x6wKsh5hR8TOmmMwBs/SYHgAVLMgl+3eEJMDnZHAApkFIipdTmlRsYsXaAUk7ODPyAFMKV3ZFeQpUbtExco+JoT6K+CQAgUrWQjthLhFCcru7Wi5YFCld6AUgh+OnQFQBOV3cjhOKrQCaRqoWeE3MBIJK6P76Oey39KI+PCaAkOIvQ8XUJUyg/1ucTwFJIoVMrWEgp6AnvTdiCnvBepBTG/LGiQ98e11LS+xR3nwNCIIUcA2ShhACgu3GPp4hnxCdoa0nlG0AhxtJaFjIOkE7YW2hr+Z+AlTQBobcg3VAqaQIGANczoIRMeAhLd4fJXZRpfOC8srZpgIG7vXFjrWUDpQRYsfMBBbkZSKFYW5ytFy3/5lIIp9u1xdlIoWiIDVHf9Co1gH1SWUIipE6A0rJL5OXP8GV+vvkJTx48BHA0ZLz7lCehHZ/v6mP5p1ORQrGmMEtD7I+Rnz+duuggSgpX1kUHqYsOMtjzCIA1hVlIobjQ/pqGltee3UOKX8P68o+I3hoB4MLl0RGGyvIoP9mbcM/T/n+d6y+WzwCg8dobLrYOG7s3AtgQ50MzOXz2BSvzpznrF9uGjN2sDkx3rv++po0bY8PjvpD4eiOqOfghl2+/NRonR/j6MOH20fr/BJAMcu5ANhXnXlGcl2E2vqG3q+nq25TGvgHGQgBU78viSI33NkQ6Rg+s9/ZWbAIxRbr/F7wD5xuCL5pQnKUAAAAASUVORK5CYII=", "iron": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABaElEQVR4nO2Wy0rDQBSGj+JjiIsigW4ibb2EFjfSpS59ApeufQE3ghvd+Bpd2Z0aBNObjUURS7UGb88gInPOuDEpc4tgk1XywVnkTGb+/8wZhgHIycnJyTozpoGCZfOkxYLHO0VvLm6C598mJl6rLGnzWgNh9YwB9LutqcWvLs+jdeVd0LagYNn8onUDfm8ivlYq/inUHQyNY5XVKmxUy0objC1AhoBI0Tfn8Uei7T/Ejh8f7mvzs3Ii3H4kAvoNp1wEzrkxvOv76F9zcGH9EKUFBcvmp2ceDPqd2Ir+Q2nZgc16TWiD0IKoekQgInn+1JwcHUQ6oQmlBY2mC36vDYiUeKw469BouoKecgiREDqeK6cTQ15bMbC9VU9NXIdg4PvrE3Z29+D99Tk1weBpCOPR5L7QtiCNAxgi3yeKAcYYIGJqBuTiFAOElPEdQEJ4CUapGZARruL5hcXEHyEmPt7GxsdQTrb4AWA9ChJ3mFKcAAAAAElFTkSuQmCC", "wood": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACm0lEQVR4nO2VS0hUURzGf0oLQXe9YMCVkNhCaiVI4CoqUpc+BkxMKHIqDDElfFADEcZsTPJBKBI0li1c9BIpkEylxzimXbFSUWdG1DKzFK0557a4zjh31NW9YcH84cDhfNzzfff8Ob8DkYpUpHa4ogKTg/tiVLM3T7bEbbn+3vcTAGVuNWpXqNBecdI0c3tzNwDO1nLdem7+DZItccEQugBCCtwTC4bNn3QrmnlzKe9c4zrN2VxK7umbJFviUOZW9QH8fhUhjHWis2dEM2oq4Y1rgqqaNp1+7XIOzqYScs84yDm0R43WBRACIaWhAeBsKKbfvWFuy0jClpEEQFVNG/3uCZwNxQDoAkgpDQ8AxMa8KD0RxbuE4l2iKD0x6GO/8wIgvAXScAsApF8ghRZAqCpS1fZ09nk0PSRgWAuMHX+gBUKKoEHj448k7o9lcPI7374uB09AXQ+lCxD40GgLTl1qICXJQpktE4CmZ59YXNDMy2yZPH87zujAB+BfA5GjIMU089ZO7Q8br+fr1s9ead0eRH4pGfEuGTZ3KV4A6u159A17dFq9PY9zlXe3A5HxWzA46gOgrtpK37CH2pYunX6x4Ch11VbOX723GURCmMOB2ops+hVv0NyaFo81LV7TWro0rSIbCH8L1klotPwhVzL7SDyjMyvB+f2eaYSU1Dx4vTmAXxh/CwBECIhkCIg6Bma1NSFR5VYcEOZwQISQrv2Vh4S9MSjeH6wt/9ICSImq/kUSljs6OJywm8KsVAAe9vpYW/kNQGFWKi+HpvGNTQFhICo+foCx+RXDLZicWQTAfuEErs/zOq1XmWF2Urumbe4vehBJKVFM4ABEExstqbz1lOqiY9x+NBRU5qe0axoA0Y6j2GzPSP1/9QfiPLXXddDZEgAAAABJRU5ErkJggg==", "food": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACZElEQVR4nO2WX0hTURzHP0pQ+NJDfyYEZvlgNQshk2UuJBIffTEwjIqC3qOHXkMIAnvxKRkkGROivUo4JoLYdOrKgU6TtWyLcpPqKfa0e04P45522t3ubQQ9tC/8uIfvfrvf7/d37z33Qg011FDD/466P2nuaGqQTnuj6Zyjc9s2/S66Mnnb9qTnhp46NlP2h2Lh5Ymbil9Yz9ga6GprVOvOG88qGrE0YIpHxq9Tf6STT7s/LIVSsVl7M+6CGc+t55YmSgyY4q99Q2T2tQGQ3M4C0HLMpfUmt7OEAn76LrdrfHAmBqDx50+56L4zWWKi3sr13NggO3vdSCmRUnK8+bASNDmT771yjeBMDCGEqt5LZ5QRkwuv7zA3NliipRkw0+fzksRyCCFRZaKYExJCAT8AhiG1MlHMPfSvajqWEwiNDrAYzyCEILEUVGmPNh0C4GNqV3GJpSA9XjcAs3Nr2hSs+IunGwmNDmh6e0rTCwxDqIatxWm1nl/YBMDbdbJklIW0wpZ/9CKm9KLpXJ02gamRfiKbWS1JcV3wtCoj1fLdbhdTI/2lE7BKXwlO0pbjH79cU2ttAsIwyqY3q/NsCwCRlUT1vPxlRj2P5j0QeNDHm/ffHU2hGoQ3dpl/mwIK+4G6BNF0rq6jqUHmhcAQzi5DNRBSKj2weAyvDodob95POJ5FGOKvVTieLdRqWtMruxUDTNzv4cmrBJ4TB6tOHHn3tXBc+6y44q3Y0dtw/J6XsekkAJ7WA/aiW9/Uejn+xVLY1oCVEQDf3S58wQ8V/xPd0F/ZVX0PODFT0YTDL6Ia/jl+AgAR7sPeuAktAAAAAElFTkSuQmCC", "brick": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABYUlEQVR4nO1WPUsDQRB9EQuLVPaKTUxlvE7sBbEQ7C3s/BH+B3+EhX3AQsTaJmI4PxD8KEICekQuargiRXbGQjhyu9nNHHhes6/aZd7MvL3bd3OAh4dHyahMboLFKv9X43CQVABgXg+c7W8X3nz39CJdGwIUEW6iAZaCQFTs/KULANipLVs5vTBM11e9fiY2RQBDEYNyvgwXX00EibNEUwAziBmddlvU+LJ1DwCoD9dEfF2oIWCsOKNYCmmO4AkoEFNuAdIc1gQYNqwuGJr+HMlonNpwrvBuM2Ac93hrA3cfXwbx5PYJAHCwXhcVtvGv32O0upFdgCIGOS6UKybh6/spl5Cg2N7EFZPwGbMEEDlvdF6H6Hzdht4FxnGPNht4jIfiAs3nDgBgb3VFxA/7n3iIYruA30GU/1MszdFp5iwgKnsWuF1gLyzL8S7QYRz3sFFD8/Wt0KbJ6Dtdl/5X7PEDGLDTjWW2hjUAAAAASUVORK5CYII=", "people": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAC+UlEQVR4nO1VTUhUURT+ChcuZlO0EJIWSf5QMT7pR6IiaFEQFW4DayEEbVq2EFq1rSjETeCiQksEK0llQFCSaaaxfFrO+CYRCbI/K1FauHj3nBYz7857c9/PNYsWdeDAzD3fvee757vnPOC//eu2KQrQWB3j8rWp9z8i922YgDuxOd0j1434ud9KpCIsaE7eBwC8S2WVNaOpdaO5gwnI2wuBhYm8J7aQzuHp+GuJK6/CeiXzDTRWx9hMd2H+Zd4vDACo2VcHo7lNHu6RLN0lcUZzWyiRYAlIgIgCw7du9ilr5vM7AIC5zKyyZhy66HtOMAERToC5VGm3ZPlXcx5cPmNhKJmVuPIqbA5KYBy5hLp4DUiQ4oPjb3CvL+HBm6OdmM3kffEnmxtgjnb65lEI1FfFeM0u/iGBweQMiEj6YHIGVLz9ml3AO1g3rtyvdzzSIwAAnWcOFKpw/DK6+0ewO74TQ8kshpJZdPePoLt/xIMDAIjg5EQEJqU5APh0QX1VjG+f3o/c5xUAwN3Jt8qmC021AABzcRmZxSVUFl+SOXwD01PzCj6RnsWDJ6MA1E7wfYTEJMvcauzyiRdi7JKisgIACQyncjhxsL6U/IUlfzuSWZ9KJHwlEAIg0vBiVePnHwIAjFNX0DswBmPPDiRSOSRSOfQOjKF3YMyD06gAy1uGmVMBYsLWo1cBAN+fXYNxtt2Dc2IzyR6Umy8BmxhCg4AzJVjYYBIAgC2H2xWcE2NW54ovAeF6A2HG8i0I38N9NugRIGJQQNt4cI4EgsAhU7OUP6ICzlCxCRDR+eUjZLbBLH6JgNIF7cf2wlpalQ8xzLNLy4WDhQATRbojgZyefgQc/XUcAGpbOvDtYx7MFOnbtjegtqXDk095AyT09JeEiyNY16yJx55bKwRs1mtBx3T1L+G9ZBUCwjXhdIyK+usT8B6uSqA5BUsHkt4MKG0IJ2ATQayjBO4pqJc/UgKG9WVV+0Biga8frGhggHm+ze7+/NPm/iT/VfsJCfpslCJLgOUAAAAASUVORK5CYII=", "plots": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABh0lEQVR4nO1WwUrDQBB9TVtaitYqCLUgevAiePVjvAge/Yt+gHePghc/RvCiIIIUghBKkSjVhhTcGQ/dqtndmI2b2kveZbvZyczbeS9DgRIlSiwZlZ+bg26L/6vw3TCqAEBNPegfHy68eP/y+uu3RoAE4yEYL6z4rf+S2GsEBDGIkkpMj3YAAI0r35kAKyLrHSACqVHzs5TneaDmSO3A0/C7VT3sAgD8IHQqvt1dB1sRUIKCsxunwnMQs6UExNjaXCukaDK3fjm9A0I3YRqqJ3uzdy4erUlkSvDBDGFptqpcbeMBQL2bcQ4QMcLX98xkPbk+h29WxTc6KzYmJGsJ8pqTDDPGYMKZUdqrrVzJrQgwQ72a1STMi/bpPgBgfH6vnXFWBwSnT8K8MOUhZEkgTRjH0z8X7sg1iuLE82azAaZkrNMcSEOaOYk4+ysgKUGtXnciYSTAFgSK6MDvJJJ7gwn1eV0ksiWQn6EHUo+cQfA0Ap4aJARhMJoUXhwABqOJJsHS/xWX+AQDGvXwugxzXwAAAABJRU5ErkJggg==", "city": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACUUlEQVR4nO2Wv2sUQRTHPwmpjnCcvUhIYieicIEkWPgP2FkopEhhJaSzsjVdrMVCSArxL4hXi6jXqBE1QlAsRE/OE5XseZK9eW8s9sfd7d7szRZiky882Nm3+9nvvJl5LBzrWMf6z5oaHpw7WbGTXnj1uTc16ZkynJlsYq95O70+v3IjN/aVLydnAFHev/jIw6cH48e+8uRMJxdp2URQUawq48aTyluWM50jiEFU0PTFzNhXnpz8Ehil8eTAPfaVJyfd0T47N1HRSSjLGVmCvd2bbG+u8eMwzMX25hpXLq14gctwRpdANF2js6eq6e3Xnw5RVaz1nFwJzqgBYxARAKwqP/8I37v9iCklNmIJTqYCg6QdCiBy7nkUfTnjDUiUVAud2DWAiqJx6R7dWQegvn4vzT/fuQbAxes73hzI9AErgmpUundfuoRHhvDIxM4ldd7cb6Ufv3D6RGqmud8qxclVQE3k/P6ty2QVdbHI+cZWA4DVxRrtIGR1scazD7/Y2GowW5nx5uQqYOJu5Qq1SrcXzWR5oUY76KMW2kGf5YUaAN2e8eKMNSDx2rniwe5LAJbmq7SDELU2jXYQsjQfHbkzV+8WcoZPwYiBJOkKgPpclU5gsJZcdAJDfa4ar7Wb4+wDYgwan1+XJJ6xS2++/o4n4+Y4N6FPs0lmW5QHCjmqrgrIoIO5JFpcgSRVxHF2QslsENcHCisw5iN5hsuAGXQwl9TqhApEuSKOdS2BiuHx21axAYVvQb/wGWAiJ1GpH5KkCflotpL/2crK5xf/n+svcurKevQmHiEAAAAASUVORK5CYII=", "bag": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACgklEQVR4nO1XQWgTQRR9ikgQxEMh0ggioqWHUCS0qd5EiohBKopHD6XiybMiCl4EURAvBfHkoafiRRFFrIhQaW0SitWkbWIVbE3SaCMpsaXIzh8Pm91ms3+cWWm96IOFyd//33/z/84fAvzHv45Npo7RcEgGJc98XdXybwlCeKuvy9j34v2UkZ9WQOPOBRGmCzUt6eTnqhurq4K2RNFwSF4/GwMAzBT1yR20R7bj6uCEtg1GLZAkPcnfzS2xfh27d7jrodF5I6FGAgQRSEo3efbTIut3Oh5BrvQDAFz/dRFAJEFkE8o6cXNpo+GQ5Px08PWnM7It8HELinRxxc3LVuDpjcSGJT9++YnnNytACInUbAX74oe1hLPJV8bJR6bKPhsvoN5Lkz46PTcBR8cKICFARMiNvTQmNwERmQmwpIRQ7P7mg3FtoktnunkBjE3xDQhWrYPUox7lu67eF8pYaVoBEvL3vbUEJiarPvPzZMWOV8QafwOC9AJI+Hfj7FwVy01HZQtGZ74BAA62tXAOECR8ZllP3NyCN/kKK0gpoO/2iLs+37MX94Y/AgC697e4AtgKyLUKjH9YS5rMlMwFrFqEa6fakVtYxsNkAf13Xrvvzh3ZAwCQlsBw6ruSdCy/iHR2wWM7Gd+F919qyM5VPXbfXRANh+SV3jbkyyse++N00V5stZSJXfy093WiM+IxZwo1TM8veS6yzVy8cwoan0SsFYlYq03e8Az0H/LZHN9mDu7b5AcRCQjFWT52YKe7fva2jAt3Uz67KtZ4EgrdHKjjaEe4gVzvbzwHLJIQAS4ZUxjPAdKM4j+FZDbFV0BITJWW110AB/YYbnRSk39Mfw2/AKscckRAi5XvAAAAAElFTkSuQmCC", "challenge": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAEKUlEQVR4nO2UXUyTVxjHfyVoGMYty5xLFkOiGNgkUETFaLIsS4yLCctiZrJ4uWy6bLe7WOJilsWpQ2KmV17s48Iw9QIHKOPLFii8La1UpBDYSvgagS2ZUj5CocB73ncX5RzelpaWfVxtzxU87//rPOc5hf/rv162VIA9eUWm/HtksDclfrOchB+tAgDDwQC5+fa0BCXXykk3TIyItR73j5imaZp78orM+HDxPMmVHFnJeBnJxGR6f98QuhD4+4YYDgZShh8OBmI4lyqur5tEygByVLn5dg4W7kUIgRCCi+Vfq5PGc6w9iW+qv893334fo5lWgHiCFHzj2JtqClZD6717Hg0ovGEYG5pDilcghQeDATwP+1T/aGkheXFjjce0PGjk5s3KvxfAGmIgGKCzc20Hjhyxs281RPy3VkcTlZU/pDSHDa5AlhTYl2/n0GG7Gq+mdQPQ+3MATetWfWdzQ9rmaQWwChW9audAaQm6EJx9/z0AVnTQhUAXAueDRm7dup22edoBrIK6Dh+f/QAA3+MAHs27qaWLr8x0gbIO74/eu7urh063W/U72pzcrbq7WbnNBwBwdfrxejrU/5qrheofq/+KVPpXIMup+fB1amrs7a0OZe7UfP9eAPkcdV1X5h1tTmpragG4XHGVa1e+jMH+YwGkYJ3DxUOvW229WF26C19dQReC0qOvUedwbSpEygBSqKbRid/nUad3t7dSX/cTAIXFB1Tf7/NQ0+hMO8S651K8a6sizWW/AkBVXTOB7i6F8Xk6aG5sjOHFY+wlhzhVdhyAZxd+Uf2eieUYz4QTcF0rUMQ7NfV0d6299U7NpcxHBntt8s2fKjtOQdF+hevu8nKnpl6ZS80NJyBPvxBZy5WdFb3njy7dpsvrpsXhUOZWrhx3ZdU9+noecePcaZJpWacQM4GFSIYinCx+EYDm8jwAbpw7jbnBL53sCV0oc8mVWlb9dRPI25FlArxtj4I9o3M8mVsCwHV1Nyc+G1ak+HuUZd2fhou5vP7JKFZNgNrAEwAGn0ZsADZpDFBWtIPfZpcV+OXntlLX+5TyMzs5uPcZAN76fDRhCGl+/4vdAPiHFvn0mz+SasrKBDhR8AIAE9NL6sP4dISxqUUAhDDwBcMAVJ/P4eSF8UQDoPp8jsLJEsJkbGqRnOezlIf0a+ifiu6AYZpMzi5hmCaGafJrKEJofoXQ/AoAWn8YQxgYwuD6vamE5gCGLhRO6w8rk9D8Ci9t36L0J2eX8I7NAatL2DQQYue2TMZDEcZDEabDUePsLIPsLIO2QBh7zha0gTBtgXASe3jn8mQMTvI38siQy2CYJjMLOjMLOhBdkp6JZZu863crfufDY9uBxEsoe7ouaO9bVL2eiWWb9HAEZ5hZ0CnZtU152GDtBchmotNZNzydV5AME+/1J92x2qRj7e26AAAAAElFTkSuQmCC", "market": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACeklEQVR4nO1WQWsTQRh9G4qEECVeClq0EmkJIiK0UpCgtAQL4g/w4h9QDyLSc/HgwYMXS08FiyL6A4oglBQxNpUN2kCoiW1pQWxrE2RLk02VzIyHdcbdmZ2kxW17yYOBmfdmvu8x883sAm200cYhw+Cd87EIO+jkBcs2OtzEfOqyMqn6ZNQzjt4fDYRPXrgGAPAYIIQh+3PLM/GiZChTtgLhOULuQd9MFgPHj4EyJpqMoHjFQMGyDQBoMALCqGgyguJ5vg5lAWGgVO9Yp+2V5wjJRDKTQ1/sKAhjGHg15tFmb94JhOcFqBjg20IZ3dfz53kAnyMA9McQ9PZrDQx+/uR0+lOCm8tNg2iqWcePrCz6xmlqoGDZRqIzzO4O9whu7K0T6H3FcgxKa3Q8APjFaWqAg1CGlbKN0kYVAJC6MiQ03t+x/i0PxxqeOQ5CSpzY6aThnqE1QKlTiIwxRCPOPTZfnBX6pVvLCMcayK3+NvrPHGF+ejRCPXH8oFxD9w5QylDZdp5mczKOj3lbNHMyDgAQyTX6y+wSKGXQPYbNDfxdZU50I5uvgRIqWjZfgznRvSu92XPsOYJEZ1jMevZuFQAQjQCMOFsp4+HzCoDWerrwQ8lR3NwxANf/ABdHbvR6goyniwCAufEuzC78Enx6vo6pTE2Mm+m3hxKemI+nvuoNPLjeg6VN27NgeuEbACDz9AQevbYAAG8+1AEAqXOnWupufFmrorS2pTdwbziO5XIdMmaK3xVuMNG1a52juF7F4vq2MKB+Dan/M3y196TCuee10gUnUXv+HP8vmBTbxwAB8anooCBfR98jKG3UZHrfoBThQSXmRXjo+ANXZ/COinkuTgAAAABJRU5ErkJggg==", "curriculum": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACPUlEQVR4nO1WQWsTQRT+Ch5y8JCTvWoiorcsjaWWEENoFbV49lT8D9JL9aaIiF4CnsVbFNqD4KWV0oqorUKLlCptUnJS6KlCkBUy73lIdvbNzK67RsXLfrCwb/Z7b76Zb2ZngAwZMmT4zxiRQamQ5+B9a/9wxKX/GaLqH7FJm+0OvOJxgzysILuGrB/AEQAobLbbRotXLKaeHbtTu9ajh/eMOFJAZ3vDUr0rxJxCqZBnv+s7mbmjOYff2X5rcJgpWQCRSdr/+E6I+QQAODN6AvNXT+r2u89b+pvk2yAyXUklQKK1tR4yCWgdfMfOl67zLQ7MiQLolwIMJhGIWI8qTV4KC3pgpQAAK0svdGv9whW3GLExoiDPzpX5TL+xBmpTl2ILAoAajD6YAcmRuUA4O0NbUK1fNOJGownFADHAEZw4O5IXIYcz8Hp1WTdXatORxYhDG2SnMlfmJ68B6oGo7+VktR5bEABUsAjZ5cjcvjiVUoCKtmCiUjPiRqMJooEF7HKGt4BCCzbevNLN45PVCK39BRhlgcyV+cmLUIUCyhOV2IJaAPcfmyNzpbgUFvSwtBL+SqdrZwEAY+PnLGITTAQW20BymMJ/wvLqe6ebWAGed9mIb85dx537jwEAU+fLptbBNgxslRa8XPug3xeeLqQTYB+zpUKevbEZHd+6MYvbD57o2N6GcqSLzxaNjuKO8NSXDPuc97s+rpVHsbZ3CAD4+u2HPo6TOh1KgI3Tx3LObefzgf/Xr3EZ/jl+AlYmdyxToejHAAAAAElFTkSuQmCC"};
Object.assign(ICON_IMG, {"res": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADDklEQVR4nMVXW0hUQRj+ioglCDYQL2E9rBZWKFYsuNVjvoRQGD528clCJCkREl8WygcLwULM6MEulCS4GlQvtSpJZymxXWUjV/eQa+QFIaEwiTNzetg9wzk7cy6bK30wcOafOfN///zf/GcO8J+xZSMvV3hcarotJK9ntOY/E9CcS/FWZvMV3ciYhOOJomileAt+vE+w/q5je+ErasuIwLZMnEuxZmbz7W8HiAJKCLM98Ac5snZkHDGt8LhU6fNVLEvfmC3XV2jo6+2M5MEOWxJbnRAAACgElFDWFscSCLyVDTbNrjVp8ortss4JEAWEEtYCQRm9T8eR781DICgjEJQN44QSdLe9s13WVgMl+al8KsZ8q5QCAHyHu5jt8jUv5j8scHOs4HgHfN4e7Dmah6HhOQwNz+Hx8zAAoL6qGPVVxclJhILoGqXcweFgK8KSfJd6vaYY3S9nubGTR3az5zcT3wEA0lgt7nSMAwCeDUwBsBah6UCZx60CwJ+1dTSf9WB28bcdVwQ/LXC21TVg+w4XAGBSXuX8WWqgv6sOp2s7oapAdP6XLYG8nJ08gcRP9HfVoaa+R/iOJQGiJEV0a0C2dW6Fu0/GTMeEBLTtVwhBS+MZAED7vVcZO26+dAoAEIok2LrpaRBqoMzjVh/dvoDwl2ROS70nTJ1MfTSPTo/ykgKcb3rI6cA0BYqSPEoALI+TNscO3X0hod2UACEENFVIwqFRR06soKriIMx3gFIQB5XMKajJWhwBTYA09fHJFtRUGtOFKCzFna3VCE8vgKR2IRut/EABOlurOV/CFBCFZjV6Db2DE84IKJRkNf8aqECIQgKUUFPRbASq4DgbCLAKqBDH5zsTaEHphciJ0N9QiWh8GZTSrLfSfbnwN1Sa70Ayerop0Wvoex21JkB1FXAzQFXj2lwKbt4fQVGhG5HYUlbrQCS2hEhsCdPxRYM/7muoCREAmi4ex+DIDBs75MlxHGlUXjH0Z78us2d9JbS9kunReK4CL0b5u6EIcmKFs4muZI7/4USE7CBymI6//as86S4u/KAAAAAASUVORK5CYII=", "books": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABfElEQVR4nO2Vv0rEQBDGP8VC7gGuljyDh2Ahgvc69j6CL2BtYWUr2liICGJhLo0pbDzFP5BIFEQUi90ZG5NLsrsml81emvsgxU6Wnd/O5JsAc3WsBReHrq4ss+md//BTyLnkAgAArsc7Smzg7SoxLYDX7xlvUE8ECIGXq+cscnR2r91prEDgnzZOP9wYApJAkrIYk/5OzloAKUAksyUxabcZAT5He/Bvk+YAQkDKHABNCcDMYLb4FIQstWBKACJbAAHKVaABgDSWrR6ALADUbkFqwTZacHzxpIS9fo/Hr9/ZMPqnAoTLm7hx/sHmQa19yii2H0LVqqzA2vYJksew9cTRXYCv8LAQ0wIwk13/DWKoZ+oBbC1oJKgJQLYOqJ8fi/nFxIKU2bDV568F+Q/d2IJ4HLR4d7MKNpyFBVOlVlQqsL+1jjD5cJZ4FL3hPI6ytQJgPYIrVD565gAozQIFwPo3XJW+ugJupuDk/IoKMDOC+N0ZQFmd23CuzvULtxIXP8tZyU0AAAAASUVORK5CYII=", "auction": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACNklEQVR4nO2WTWsTQRjHfxGRnnvoxVIwYqn1Bau3gkgPIognEUUQRD+BB/EmoqAUPPgN/AAeBUFQFC0UimjVNps01iRuk1hSjGlSfCMz4yGZtbvZJDuTSC/9wxxmn33m999nnhkWtrWtLVbMNnEkPq4G/2RCY+Vd8Y65bsbxuDttDWjNp6765hNjD8l+TrR9f8/eA755zwaoSwpzqwA8fpUHYGZuMfTVF8+fAo3q6Srs6N1AHSEEQgiklADePDhOTJ0kGaiOdQXcjBMbHB5Q1AVSNMBKKs9AO929Pd0fA57qAtE0ICMY0FXS6n0LpERuGg1Psu3QJkfi46o/Bgx6QAjB5PEpZt/964O+bMGTma++R69fPuuYsjlufREBHBkeUGHPu11EWm7GiVkbGBtqwB9cOYZTqPli73MV3qRLAKRKvzoyrAxo+P3LR0kG4B++VHj7aS0S3MqAhk9fmiBVDMDddeaXo8PBsAk1/N7Fwzj59Za4ap6CqHAjAxp+58IhEoGyAyysVPmY/RZ1OU+RnGr4rXMHSa9utMQX81UWcmXA7OvBoAI3z+4nVayGwGsk3O9W8EgG9NfXhUJI/7FPFGokVyrWcOiyBRp+48woy6UfvphTrJFqNqItvKMBDb9+el8LPFncYKnYOxy6bMG1U3GWQppOKvPj1k6+BUaHwu92E6V7PQXnJ3dbwx/NFoxzWgxIJcmXfxsvlFv7aZwTakAI5f21mMgmJ9SAlIpsoOv/p7a8Cf8CCVZY6UXvw+gAAAAASUVORK5CYII="});
const ICON_ALIAS = { land:"plots", health:"heart", energy:"bolt", science:"plots", mat:"wood", book:"curriculum", hist:"curriculum", din:"curriculum", geo:"curriculum", math:"plots", ar:"curriculum", sci:"curriculum" };
function iconImg(id, px){
  const key = ICON_IMG[id] ? id : (ICON_ALIAS[id] || "plots");
  const im = document.createElement("img");
  im.src = ICON_IMG[key] || ICON_IMG.plots;
  im.style.width = px + "px"; im.style.height = px + "px";
  im.style.imageRendering = "pixelated"; im.alt = ""; im.className = "pico";
  return im;
}
function iconCanvas(id, px){
  const cv = document.createElement('canvas');
  cv.width = 8; cv.height = 8;
  const g = cv.getContext('2d');
  (ICONS[id] || ICONS.land).forEach((row, y) => {
    for(let x = 0; x < 8; x++){
      const ch = row[x];
      if(ch === '.' || !ICON_PAL[ch]) continue;
      g.fillStyle = ICON_PAL[ch];
      g.fillRect(x, y, 1, 1);
    }
  });
  cv.style.width = px + 'px'; cv.style.height = px + 'px';
  cv.style.imageRendering = 'pixelated';
  return cv;
}

function toast(msg, kind){
  const d = document.createElement('div');
  d.className = 'toast' + (kind ? ' ' + kind : '');
  d.textContent = msg;
  const tb = $('#toasts');
  if(tb) tb.style.bottom = 'calc(' + (108 + toastLift()) + 'px + env(safe-area-inset-bottom))';
  tb.appendChild(d);
  setTimeout(() => d.remove(), 2800);
}
function toastLift(){
  if(activeScreen === 'tahaddi' && tahTab === 'map'){
    const mc = document.getElementById('mcard');
    if(mc){
      const r = mc.getBoundingClientRect();
      if(r.height > 0) return Math.max(0, Math.round(window.innerHeight - r.top - 84));
    }
  }
  return 0;
}
const show = sel => $(sel).classList.add('on');
const hide = sel => $(sel).classList.remove('on');

function enLeftText(){
  const left = leftMs(S.enTs, EN_MS);
  if(left <= 60000) return 'دلوقتي';
  return 'بعد ' + fmtDur(left);
}
function renderVitals(){
  const hp = clamp(S.res.health, 0, HP_MAX), en = clamp(S.res.energy, 0, EN_MAX);
  const hf = $('#hpFill'); if(hf) hf.style.width = (hp / HP_MAX * 100) + '%';
  const hv = $('#hpVal'); if(hv) hv.textContent = ar(Math.round(hp)) + '٪';
  const hb = $('#hpBar'); if(hb) hb.classList.toggle('low', hp <= 30);
  const ef = $('#enFill'); if(ef) ef.style.width = (en / EN_MAX * 100) + '%';
  const ev = $('#enVal'); if(ev) ev.textContent = ar(Math.round(en / EN_MAX * 100)) + '٪';
  const eb = $('#enBar'); if(eb) eb.classList.toggle('dry', en <= 0);
  const nx = $('#enNext');
  if(nx){
    if(en >= EN_MAX){ nx.textContent = ''; nx.classList.remove('on'); }
    else { nx.textContent = '+١'; nx.classList.add('on'); }
  }
  if(eb) eb.title = 'طاقة: ' + ar(en) + ' من ' + ar(EN_MAX) + (en >= EN_MAX ? '' : ' · +١ ' + enLeftText());
  const hbb = $('#hpBar');
  if(hbb) hbb.title = 'التركيز: ' + ar(Math.round(hp)) + '٪ · بينقص ٥٪ على إجابة غلط و٥٪ على السفر · بيرجع ١٪ كل ٣ دقايق';
}

function renderChips(){
  const box = $('#tbChips'); if(!box) return;
  box.innerHTML = '';
  const items = [
    { id: 'pop',   name: 'سكان', icon: 'people', val: ar(S.res.pop) },
    { id: 'plots', name: 'فدان', icon: 'land',   val: ar(plots()) }
  ].concat(CONTENT.resources.map(r => ({ id: r.id, name: r.name, icon: r.icon, val: ar(S.res[r.id] || 0) })));
  items.forEach(it => {
    const d = document.createElement('div');
    d.className = 'chip'; d.title = it.name;
    d.appendChild(iconImg(it.icon, 16));
    const col = document.createElement('div'); col.className = 'c-col';
    const lbl = document.createElement('span'); lbl.className = 'c-lbl'; lbl.textContent = it.name;
    const val = document.createElement('span'); val.className = 'c-val'; val.dataset.v = it.id; val.textContent = it.val;
    col.appendChild(lbl); col.appendChild(val); d.appendChild(col);
    box.appendChild(d);
  });
  fitChips();
}

function fitChips(){
  const box = $('#tbChips'); if(!box) return;
  box.querySelectorAll('.chip').forEach(c => {
    const v = c.querySelector('.c-val'); if(!v) return;
    v.style.fontSize = ''; c.classList.remove('tight');
    let size = parseFloat(getComputedStyle(v).fontSize) || 9;
    let guard = 0;
    while(c.scrollWidth > c.clientWidth + 0.4 && guard++ < 24){
      if(size > 8.6){ size -= 0.5; v.style.fontSize = size + 'px'; }
      else if(!c.classList.contains('tight')){ c.classList.add('tight'); }
      else break;
    }
  });
}
window.addEventListener('resize', () => { fitChips(); });

const curOwnedCount = () => curriculumDocs().filter(d => S.owned[d.id]).length;
const MISSIONS = [
  { t: 'افتح الوثيقة اللي على الأرض واختمها', done: () => isStamped('u1-l1-c1'), go: 'city' },
  { t: 'روح للخريطة واختار مدينة تقدر تسافر لها', done: () => openCount() > 1, go: 'map' },
  { t: 'اشتري أو بِع حاجة في السوق', done: () => (S.deals || 0) > 0, go: 'market' },
  { t: 'خد وثيقة من المنهج', done: () => curOwnedCount() > 0, go: 'curriculum' },
  { t: 'افتح ٣ مدن على الخريطة', done: () => openCount() >= 3, go: 'map' },
  { t: 'افتح كل المدن التسعة', done: () => openCount() >= 9, go: 'map' }
];
function currentMission(){ return MISSIONS.find(m => !m.done()) || null; }

function renderTasks(){
  const box = $('#tasks'); box.innerHTML = '';
  const m = currentMission();
  const tick = document.createElement('span'); tick.className = 'tick';
  tick.innerHTML = m ? '<svg viewBox="0 0 12 12" fill="none" stroke="#c9a227" stroke-width="1.6"><path d="M2.5 6.5 5 9l4.5-5.5"/></svg>'
                     : '<svg viewBox="0 0 12 12" fill="none" stroke="#8ef08e" stroke-width="1.8"><path d="M2.5 6.5 5 9l4.5-5.5"/></svg>';
  const tt = document.createElement('span'); tt.className = 'tt';
  tt.textContent = m ? m.t : 'كل المهام خلصت — المدينة كبرت';
  box.appendChild(tick); box.appendChild(tt);
  box.onclick = () => {
    const mm = currentMission();
    if(!mm) return;
    if(mm.go === 'map') openTahaddi('map');
    else if(mm.go === 'market') showScreen('market');
    else if(mm.go === 'curriculum') showScreen('curriculum');
    else if(!isStamped('u1-l1-c1')) openDocument(DOCBY['u1-l1-c1']);
  };
}

function ownedCardCount(){ return Object.keys(S.cards || {}).length; }
function newCardCount(){
  return Object.keys(S.cards || {}).filter(id => !(S.seen && S.seen['card:' + id])).length;
}
function renderNav(){
  const dot = $('#bagDot');
  const n = newCardCount() + bagPending().length;
  if(n > 0){ dot.classList.add('on'); dot.textContent = ar(n); }
  else dot.classList.remove('on');
}

function renderTop(){ renderVitals(); renderChips(); renderTasks(); renderNav(); }
function initVitalIcons(){
  const hp = $('#hpIco'), en = $('#enIco');
  if(hp && hp.tagName !== 'IMG'){ const c = iconImg('health', 16); c.id = 'hpIco'; hp.replaceWith(c); }
  if(en && en.tagName !== 'IMG'){ const c = iconImg('energy', 16); c.id = 'enIco'; en.replaceWith(c); }
}
document.addEventListener('DOMContentLoaded', () => {
  initVitalIcons();
  const eb = $('#enBar');
  if(eb) eb.onclick = () => { toast(S.res.energy >= EN_MAX ? 'الطاقة كاملة' : '+١ طاقة ' + enLeftText()); };
});

async function stamp(main, sub){
  $('#stampMain').textContent = main;
  $('#stampSub').textContent = sub || 'مدينة العلم';
  const sw = $('#stampwrap');
  sw.classList.add('on');
  await wait(1200);
  sw.classList.remove('on');
  await wait(180);
}

function openDocument(d){
  DOC = d || DOCBY['u1-l1-c1'];
  if(!DOC) return;
  if(isStamped(DOC.id)){ toast('الوثيقة دي اتختمت خلاص'); return; }
  if(!S.entered[DOC.id]){ S.entered[DOC.id] = true; save(); }
  S.owned[DOC.id] = true;

  $('#docCost').textContent = 'فتح الوثيقة مجاني — مفيش دم ومفيش طاقة على الأسئلة';
  $('#docCost').style.display = '';
  $('#docKind').textContent = 'وثيقة ' + DOC.kind + ' · ' + DOC.subject;
  $('#docLesson').textContent = DOC.lesson;
  $('#docTitle').textContent = DOC.title;
  $('#docBody').innerHTML = DOC.body.map(p => '<p>' + p + '</p>').join('');
  var _qn = (DOC.questions || []).length;
  if(!_qn){
    $('#docStart').textContent = 'الأسئلة لسه مش منزّلة';
    $('#docStart').disabled = true;
    $('#docCost').textContent = 'الوثيقة دي أسئلتها لسه ما نزلتش. جرّب «تحديث المحتوى» من الإعدادات، ولو لسه، كلّم معلمك.';
  } else {
    $('#docStart').textContent = 'ابدأ الأسئلة (' + ar(_qn) + ')';
    $('#docStart').disabled = false;
  }
  save();
  show('#docSheet');
}
$('#docStart').onclick = () => {
  if(!DOC){ toast('افتح وثيقة الأول', 'bad'); return; }
  if(!((DOC.questions || []).length)){ toast('الأسئلة لسه مش منزّلة — جرّب «تحديث المحتوى» من الإعدادات', 'bad'); return; }
  hide('#docSheet'); beginQuestions();
};
$('#docSheet').addEventListener('click', e => { if(e.target.id === 'docSheet') hide('#docSheet'); });

let Q = null;
function beginQuestions(){
  if(!DOC){ toast('افتح وثيقة الأول', 'bad'); return; }
  if(!((DOC.questions || []).length)){ toast('الأسئلة لسه مش منزّلة', 'bad'); return; }
  Q = { queue: DOC.questions.map((_, i) => i), idx: 0, status: DOC.questions.map(() => null), locked: false };
  renderQuestion(); show('#qSheet');
}
function renderDots(){
  $('#qDots').innerHTML = Q.status.map(s => '<span class="dot ' + (s === 'ok' ? 'ok' : s === 'bad' ? 'bad' : '') + '"></span>').join('');
}
function renderQuestion(){
  const qi = Q.queue[Q.idx], q = DOC.questions[qi];
  Q.locked = false;
  const done = Q.status.filter(s => s === 'ok').length;
  $('#qNum').textContent = 'سؤال ' + ar(Math.min(done + 1, DOC.questions.length)) + ' من ' + ar(DOC.questions.length);
  renderDots();
  $('#qText').innerHTML = q.q;
  const fb = $('#qFb'); fb.className = 'feedback hidden'; fb.innerHTML = '';
  $('#qNext').classList.add('hidden');
  const box = $('#qOpts'); box.innerHTML = '';
  q.a.forEach((opt, i) => {
    const b = document.createElement('button');
    b.className = 'opt'; b.innerHTML = opt;
    b.onclick = () => answer(i, b);
    box.appendChild(b);
  });
}
function answer(i, btn){
  if(Q.locked) return;
  const qi = Q.queue[Q.idx], q = DOC.questions[qi];
  const fb = $('#qFb');
  const opts = [...document.querySelectorAll('#qOpts .opt')];
  opts.forEach(o => o.disabled = true);
  const nx = $('#qNext');
  if(i === q.c){
    Q.locked = true;
    btn.classList.add('ok');
    Q.status[qi] = 'ok';
    try{ if(typeof masteryHit === 'function') masteryHit(DOC, qi, true); }catch(e){}
    fb.className = 'feedback ok';
    fb.innerHTML = '<b>صح.</b> ' + q.why;
    renderDots(); save();
    const allDone = Q.status.every(s => s === 'ok');
    nx.textContent = allDone ? 'اختم الوثيقة' : 'السؤال اللي بعده';
    nx.classList.remove('hidden');
    nx.onclick = () => { if(allDone){ finishDoc(); } else { Q.idx++; if(Q.idx >= Q.queue.length) Q.idx = 0; renderQuestion(); } };
  } else {
    btn.classList.add('bad');
    opts[q.c].classList.add('ok');
    Q.status[qi] = 'bad';
    try{ if(typeof masteryHit === 'function') masteryHit(DOC, qi, false); }catch(e){}

    S.res.health = Math.max(0, S.res.health - 5);
    try{ S.mistakes = S.mistakes || {}; S.mistakes[DOC.id + '|' + qi] = { doc: DOC.id, i: qi, t: Date.now() }; }catch(e){}
    S.hpTs = now(); save(); renderTop();
    fb.className = 'feedback bad';
    fb.innerHTML = '<b>غلط. التركيز − ٥٪.</b> ' + q.why + '<br>السؤال هيرجعلك تاني لحد ما تجاوبه صح.';
    renderDots();
    nx.textContent = 'كمّل';
    nx.classList.remove('hidden');
    nx.onclick = () => {

      const cur = Q.queue.splice(Q.idx, 1)[0];
      Q.queue.push(cur);
      if(Q.idx >= Q.queue.length) Q.idx = 0;
      renderQuestion();
    };
  }
}
$('#qNext').onclick = () => {};

async function finishDoc(){
  hide('#qSheet');
  const d = DOC;
  S.stamped[d.id] = true;
  S.owned[d.id] = true;
  S.res.energy = Math.min(EN_MAX, S.res.energy + 1);
  const famId = familyForDoc(d);
  const famName = (CARD_FAMS().find(f => f.id === famId) || {}).name || '';
  const reward = 'سحب كارت من عائلة ' + famName;
  save(); renderTop(); renderNav();
  renderMarket(); renderCurriculum();
  show('#docSheet');
  $('#docStart').textContent = 'مختمة ✓';
  $('#docStart').disabled = true;
  await wait(220);
  await stamp('تمّ الختم', 'وثيقة مختمة +١');
  hide('#docSheet');
  $('#docStart').disabled = false;
  openDraw(famId, 'ختم وثيقة');
  toast('وثيقة مختمة · طاقة زادت ١ · ' + reward, 'good');
}
function revealCard(c){
  PENDING_CARD = c;
  const lv = Math.max(1, cardLv(c.id));
  const L = cardLevel(c, lv);
  const key = cardRarity(c);
  const bc = $('#bigCard');
  bc.className = 'bigcard r-' + key + ' lv-' + lv;
  bc.innerHTML =
    '<div class="holo"><i class="h1"></i><i class="h2"></i></div>' +
    '<div class="fam">عائلة ' + c.family + '</div>' +
    '<div class="nm">' + (c.title || c.name || '') + '</div>' +
    '<div class="rbar">' + RARITY[key].name + '</div>' +
    '<div class="desc">' + c.desc + '</div>' +
    '<div class="eff">' + L.effect + '</div>' +
    '<div class="blv">Lv' + ar(lv) + '</div>';
  show('#cardSheet');
}
$('#cardTake').onclick = () => {
  hide('#cardSheet');
  if(PENDING_CARD && !S.bag.includes(PENDING_CARD.id)) S.bag.push(PENDING_CARD.id);
  PENDING_CARD = null;
  save(); renderNav(); renderTasks();
  toast('الكارت في الحقيبة — افتح الحقيبة واستخدمه', 'good');
};
function applyCard(c){
  const lv = Math.max(1, cardLv(c.id));
  const L = cardLevel(c, lv);
  const applied = L.apply || {};
  const i = S.bag.indexOf(c.id); if(i >= 0) S.bag.splice(i, 1);
  Object.keys(applied).forEach(k => { S.res[k] = (S.res[k] || 0) + applied[k]; });
  if(applied.land) S.landUsed = (S.landUsed || 0) + 1;
  growAt = performance.now();
  save(); renderTop(); renderBagTab();
  toast(L.effect + ' · اتضاف للمدينة', 'good');
  if(applied.land){ setZoom(1, cw / 2, ch / 2); resize(); }
}

let activeScreen = 'city';
const SCREENS = { city: '#app', world: '#worldScreen', market: '#marketScreen', curriculum: '#currScreen', bag: '#bagScreen', tahaddi: '#tahaddiScreen', farm: '#farmScreen' };
function showScreen(name){
  activeScreen = name;
  const tb = $('#toasts');
  if(tb) tb.style.bottom = '';
  document.body.dataset.screen = name;
  Object.keys(SCREENS).forEach(n => $(SCREENS[n]).classList.toggle('on', n === name));
  const navScreen = (name === 'world' || name === 'tahaddi') ? 'tahaddi' : name;
  document.querySelectorAll('.navbar .nav').forEach(button => {
    const isActive = button.dataset.screen === navScreen;
    button.classList.toggle('on', isActive);
    if(isActive) button.setAttribute('aria-current', 'page'); else button.removeAttribute('aria-current');
  });
  if(name === 'city'){ renderTop(); requestAnimationFrame(() => { resize(); layout(); }); }
  if(name === 'world') renderWorld();
  if(name === 'market') renderMarket();
  if(name === 'curriculum') renderCurriculum(true);
  if(name === 'bag') renderBagTab();
  if(name === 'tahaddi') renderTahaddi();
  if(name === 'farm') renderFarm();
}

const PAL = {
  sand: '#c9a06a', sandHi: '#d9b37e', sandLo: '#a97e4d',
  faceL: '#96693c', faceR: '#7b5330', faceLo: '#4a3220',
  top: '#d9c49a', lit: '#c2a06e', side: '#96754a', dark: '#6d5537',
  gold: '#d8b055', goldHi: '#f3d98b', goldLo: '#8a6a24',
  teal: '#5d8b83', tealLo: '#3f6660', green: '#4e7d33', greenLo: '#33581f',
  water: '#6f8f96'
};
function isoBox(g, cx, cy, hw, hh, h, top, lit, side){
  for(let y=-hh; y<=hh; y++){
    const w = Math.round(hw * (1 - Math.abs(y)/hh));
    g.fillStyle = top; g.fillRect(Math.round(cx-w), Math.round(cy-h+y), Math.max(1,w*2), 1);
  }
  for(let x=-hw; x<=0; x++){
    const yT = Math.round(cy - h + hh*(1 - Math.abs(x)/hw));
    g.fillStyle = lit; g.fillRect(Math.round(cx+x), yT, 1, h);
  }
  for(let x=0; x<=hw; x++){
    const yT = Math.round(cy - h + hh*(1 - Math.abs(x)/hw));
    g.fillStyle = side; g.fillRect(Math.round(cx+x), yT, 1, h);
  }
}
function dome(g, cx, cy, r, col, colLo){
  for(let i=0; i<=r; i++){
    const w = Math.round(Math.sqrt(Math.max(0, r*r - (r-i)*(r-i))));
    g.fillStyle = i < r*0.55 ? col : colLo;
    g.fillRect(Math.round(cx-w), Math.round(cy-r+i), Math.max(1, w*2), 1);
  }
  g.fillStyle = PAL.goldHi; g.fillRect(Math.round(cx), Math.round(cy-r-2), 1, 2);
}
function minaret(g, cx, cy, h){
  isoBox(g, cx, cy, 2, 1, h, PAL.top, PAL.lit, PAL.dark);
  g.fillStyle = PAL.gold; g.fillRect(Math.round(cx-2), Math.round(cy-h-2), 4, 1);
  g.fillStyle = PAL.goldHi; g.fillRect(Math.round(cx), Math.round(cy-h-4), 1, 2);
}
function palm(g, cx, cy, s){
  s = s || 1;
  g.fillStyle = '#6b4a26'; g.fillRect(cx, cy-5*s, 1, 5*s);
  g.fillStyle = PAL.green; g.fillRect(cx-3*s, cy-6*s, 7*s, 1); g.fillRect(cx-1, cy-7*s, 3*s, 1);
  g.fillStyle = PAL.greenLo; g.fillRect(cx-2*s, cy-5*s, 2*s, 1); g.fillRect(cx+2, cy-5*s, 2*s, 1);
}
const NODE_ART = {
  cairo(g, cx, cy){
    g.fillStyle = PAL.water; g.fillRect(cx-10, cy+1, 20, 3);
    g.fillStyle = '#8aa8ad'; g.fillRect(cx-8, cy+1, 16, 1);
    isoBox(g, cx+1, cy-1, 9, 4, 7, PAL.top, PAL.lit, PAL.side);
    dome(g, cx+1, cy-8, 7, PAL.gold, PAL.goldLo);
    minaret(g, cx-9, cy-2, 12);
    palm(g, cx-15, cy+2, 1); palm(g, cx+14, cy+1, 1);
  },
  damascus(g, cx, cy){
    isoBox(g, cx, cy-1, 12, 5, 6, PAL.top, PAL.lit, PAL.side);
    dome(g, cx, cy-7, 8, PAL.gold, PAL.goldLo);
    minaret(g, cx-12, cy-1, 13); minaret(g, cx+11, cy-2, 15);
    g.fillStyle = PAL.goldLo; g.fillRect(cx-4, cy+2, 8, 1);
  },
  baghdad(g, cx, cy){
    isoBox(g, cx, cy-1, 13, 5, 4, PAL.sandLo, PAL.faceL, PAL.faceR);
    isoBox(g, cx, cy-4, 7, 3, 9, PAL.top, PAL.lit, PAL.side);
    dome(g, cx, cy-13, 6, PAL.teal, PAL.tealLo);
    minaret(g, cx-11, cy-2, 11); minaret(g, cx+10, cy-2, 11);
  },
  isfahan(g, cx, cy){
    isoBox(g, cx, cy-1, 12, 5, 5, PAL.top, PAL.lit, PAL.side);
    dome(g, cx, cy-6, 10, PAL.teal, PAL.tealLo);
    minaret(g, cx-13, cy-1, 17); minaret(g, cx+12, cy-1, 17);
  },
  bukhara(g, cx, cy){
    isoBox(g, cx, cy-1, 13, 5, 4, PAL.top, PAL.lit, PAL.side);
    dome(g, cx-6, cy-5, 5, PAL.gold, PAL.goldLo);
    dome(g, cx+5, cy-5, 5, PAL.gold, PAL.goldLo);
    dome(g, cx, cy-9, 4, PAL.teal, PAL.tealLo);
    minaret(g, cx+12, cy-1, 10);
  },
  samarkand(g, cx, cy){
    isoBox(g, cx, cy-1, 13, 5, 5, PAL.top, PAL.lit, PAL.side);
    isoBox(g, cx, cy-5, 8, 3, 13, PAL.top, PAL.lit, PAL.side);
    dome(g, cx, cy-18, 7, PAL.teal, PAL.tealLo);
    g.fillStyle = PAL.gold; g.fillRect(cx-8, cy-6, 16, 1);
    minaret(g, cx-13, cy-1, 9); minaret(g, cx+12, cy-1, 9);
  },
  kairouan(g, cx, cy){
    isoBox(g, cx, cy-1, 12, 5, 4, PAL.top, PAL.lit, PAL.side);
    isoBox(g, cx+5, cy-4, 4, 2, 16, PAL.top, PAL.lit, PAL.side);
    g.fillStyle = PAL.gold; g.fillRect(cx+1, cy-20, 8, 1); g.fillRect(cx+3, cy-22, 4, 2);
    dome(g, cx-6, cy-5, 6, PAL.gold, PAL.goldLo);
  },
  fez(g, cx, cy){
    isoBox(g, cx, cy-1, 12, 5, 4, PAL.top, PAL.lit, PAL.side);
    isoBox(g, cx-5, cy-4, 5, 2, 11, PAL.top, PAL.lit, PAL.side);
    dome(g, cx-5, cy-15, 5, PAL.green, PAL.greenLo);
    dome(g, cx+6, cy-5, 6, PAL.gold, PAL.goldLo);
    palm(g, cx+13, cy+2, 1);
  },
  cordoba(g, cx, cy){
    isoBox(g, cx, cy-1, 13, 5, 5, PAL.top, PAL.lit, PAL.side);
    for(let i=-10; i<=10; i+=5){
      g.fillStyle = PAL.goldLo; g.fillRect(cx+i, cy+1, 2, 4);
      g.fillStyle = PAL.dark; g.fillRect(cx+i, cy+3, 2, 2);
    }
    dome(g, cx, cy-6, 8, PAL.gold, PAL.goldLo);
    minaret(g, cx+13, cy-1, 13);
  }
};

function drawCityNode(cv, c){
  const g = cv.getContext('2d');
  g.clearRect(0, 0, cv.width, cv.height);
  g.imageSmoothingEnabled = false;
  const cx = Math.round(cv.width/2), cy = 54, hw = 34, hh = 17, dep = 10;

  g.fillStyle = 'rgba(0,0,0,.34)';
  for(let y=-hh; y<=hh; y++){
    const w = Math.round((hw+2) * (1 - Math.abs(y)/hh));
    g.fillRect(cx-w, cy+y+dep+1, Math.max(1,w*2), 1);
  }

  for(let x=-hw; x<=hw; x++){
    const yT = cy + Math.round(hh*(1 - Math.abs(x)/hw));
    g.fillStyle = x < 0 ? PAL.faceL : PAL.faceR;
    g.fillRect(cx+x, yT, 1, dep);
    g.fillStyle = PAL.faceLo;
    g.fillRect(cx+x, yT+dep-1, 1, 1);
  }

  for(let y=-hh; y<=hh; y++){
    const w = Math.round(hw*(1 - Math.abs(y)/hh));
    g.fillStyle = y < 0 ? PAL.sandHi : PAL.sand;
    g.fillRect(cx-w, cy+y, Math.max(1,w*2), 1);
  }

  for(let i=0; i<26; i++){
    const a = hash(i, 3), b = hash(i, 11);
    const px = cx + Math.round((a-0.5)*hw*1.7), py = cy + Math.round((b-0.5)*hh*1.7);
    g.fillStyle = b > .5 ? 'rgba(120,86,50,.35)' : 'rgba(233,201,158,.5)';
    g.fillRect(px, py, 1, 1);
  }

  (NODE_ART[c.art] || NODE_ART.cairo)(g, cx, cy);

  g.fillStyle = 'rgba(216,176,85,.5)';
  g.fillRect(cx-hw, cy, 1, 1); g.fillRect(cx+hw, cy, 1, 1);
}

let mapBuilt = false, mapZoom = 1, mapPanX = 0, mapPanY = 0;
const NODE_W = 84, NODE_H = 74;

function buildMap(){
  const inner = $('#mapInner');
  inner.innerHTML = '';
  eraCities().forEach(c => {
    const b = document.createElement('button');
    b.className = 'node'; b.dataset.id = c.id;
    b.style.left = c.x + '%'; b.style.top = c.y + '%';
    const cv = document.createElement('canvas');
    cv.width = NODE_W; cv.height = NODE_H;
    drawCityNode(cv, c);
    const lbl = document.createElement('span'); lbl.className = 'nlbl'; lbl.textContent = c.name;
    const bd = document.createElement('span'); bd.className = 'badge';
    b.appendChild(cv); b.appendChild(bd); b.appendChild(lbl);
    b.onclick = () => { S.sel = c.id; save(); renderMap(); };
    inner.appendChild(b);
  });
  const e = curEra();
  if(e && e.mystery){
    const mb = document.createElement('button');
    mb.className = 'node mystery'; mb.dataset.id = 'era:' + e.id;
    mb.style.left = (e.mystery.x || 20) + '%'; mb.style.top = (e.mystery.y || 86) + '%';
    const q = document.createElement('span'); q.className = 'myst'; q.textContent = '؟';
    const lb = document.createElement('span'); lb.className = 'nlbl'; lb.textContent = 'مجهولة';
    mb.appendChild(q); mb.appendChild(lb);
    mb.onclick = () => { S.sel = 'era:' + e.id; save(); renderMap(); };
    inner.appendChild(mb);
  }
  mapBuilt = true;
  if(typeof geoBuild === 'function') geoBuild();
}

function cityState(id){
  const c = CITY[id], st = S.cities[id];
  if(st.open) return 'open';
  if(S.current === id) return 'here';
  const inEra = eraCities().some(x => x.id === c.parent);
  const parentOk = !c.parent || !inEra || S.cities[c.parent].open;
  if(parentOk && S.docs >= c.docsNeeded) return 'travel';
  return 'locked';
}
const BADGE = {
  locked: '<svg viewBox="0 0 12 14" fill="none"><path d="M3.4 6.4V4.2a2.6 2.6 0 0 1 5.2 0v2.2" stroke="#d8b055" stroke-width="1.5"/><rect x="1.6" y="6.2" width="8.8" height="6.6" rx="1.3" fill="#d8b055"/><rect x="5.3" y="8.3" width="1.4" height="2.4" rx=".7" fill="#3a2a12"/></svg>',
  travel: '<svg viewBox="0 0 12 14" fill="none"><path d="M6 2.4v9" stroke="#f3d98b" stroke-width="1.6"/><path d="M2.6 7.6 6 11l3.4-3.4" stroke="#f3d98b" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  here: '<svg viewBox="0 0 12 14" fill="none"><path d="M6 12.4s4-4.1 4-6.8A4 4 0 0 0 2 5.6c0 2.7 4 6.8 4 6.8z" stroke="#8ef08e" stroke-width="1.4" stroke-linejoin="round"/><circle cx="6" cy="5.5" r="1.4" fill="#8ef08e"/></svg>',
  open: '<svg viewBox="0 0 12 14" fill="none"><circle cx="6" cy="7" r="4.6" fill="#8ef08e" opacity=".18"/><path d="M3.4 7.2 5.2 9l3.4-4" stroke="#8ef08e" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

function renderMap(){
  if(!mapBuilt) buildMap();
  renderTimeline();
  const wrap = $('#mapWrap');
  document.querySelectorAll('#mapInner .node').forEach(b => {
    const id = b.dataset.id;
    if(String(id).indexOf('era:') === 0) return;
    const st = cityState(id);
    b.classList.toggle('locked', st === 'locked');
    b.classList.toggle('travel', st === 'travel');
    b.classList.toggle('open', st === 'open');
    b.classList.toggle('sel', id === S.sel);
    b.classList.toggle('here', id === S.current);
    const bd = b.querySelector('.badge');
    bd.innerHTML = BADGE[st];
    bd.style.display = st === 'open' && id !== S.current ? 'flex' : 'flex';
  });
  drawMapLines();
  applyMapTransform();

  const e = curEra();
  const subEl = $('#tahSub');
  if(subEl && e) subEl.textContent = 'خريطة ' + e.name + ' · أصدقاء · وحوش';
  const ec = eraCities();
  const openN = ec.filter(x => S.cities[x.id].open).length;
  const es = e ? eraStats(e) : { total: 0, stamped: 0, left: 0 };
  $('#mCurrent').textContent = ec.some(x => x.id === S.current) ? CITY[S.current].name : (e ? e.name : '—');
  $('#mCurrentSub').textContent = 'الوثائق معاك: ' + ar(S.docs) + ' · الأرض ' + ar(plots()) + ' فدان';
  $('#mOpen').textContent = ar(openN) + ' من ' + ar(ec.length);
  $('#mProg').style.width = (ec.length ? Math.round(openN / ec.length * 100) : 0) + '%';
  $('#mOpenSub').textContent = e ? (e.name + ' · ' + ar(es.stamped) + ' من ' + ar(es.total) + ' وثيقة مختمة') : '';
  const mn = document.querySelector('#mapInner .node.mystery');
  if(mn && e && e.mystery){
    const ready = eraUnlocked(e), mdone = eraMysteryDone(e);
    mn.classList.toggle('ready', ready);
    mn.classList.toggle('sel', S.sel === 'era:' + e.id);
    const mlb = mn.querySelector('.nlbl');
    if(mlb) mlb.textContent = mdone ? (e.mystery.name || 'اتفتحت') : ready ? 'اتفتحت — دوس' : 'مجهولة';
  }
  if(S.sel && String(S.sel).indexOf('era:') === 0){ mysteryCard(e); return; }

  const c = CITY[S.sel] || ec[0] || CITY.cairo;
  const st = cityState(c.id);
  const have = S.docs, need = c.docsNeeded;
  cardLabels('الوثائق المطلوبة', 'معاك', 'السفر', 'الوثائق');

  $('#mcName').innerHTML = c.name + '<small>' + (c.id === 'cairo' ? 'المدينة الأم · عالم المدينة' : 'عالم المدينة') + '</small>';
  const stEl = $('#mcState');
  stEl.className = 'st' + (st === 'open' ? ' open' : st === 'locked' ? ' locked' : '');
  stEl.textContent = st === 'open' ? 'مفتوحة ✓' : st === 'here' ? 'أنت هنا' : st === 'travel' ? 'مسموح تسافر' : 'مقفولة';
  $('#mcNeed').textContent = need ? arCount(need, 'وثيقة واحدة', 'وثيقتين', 'وثائق') : 'مفيش';
  $('#mcHave').textContent = ar(have) + ' وثيقة';
  $('#mcCost').textContent = ar(TRAVEL_COST) + ' طاقة';
  const pips = $('#mcPips'); pips.innerHTML = '';
  for(let i=0; i<Math.max(6, need); i++){
    const p = document.createElement('span');
    p.className = 'pip' + (i < Math.min(have, Math.max(6, need)) ? ' on' : '');
    pips.appendChild(p);
  }
  const btn = $('#mcBtn');
  btn.disabled = false; btn.hidden = false;
  if(st === 'open'){
    if(S.current === c.id){ btn.hidden = true; btn.onclick = null; }
    else { btn.textContent = 'دخل المدينة'; btn.onclick = () => { S.current = c.id; save(); showScreen('world'); }; }
  } else if(st === 'here'){
    btn.textContent = 'افتح عالمها';
    btn.onclick = () => { W = { city: c.id }; showScreen('world'); };
  } else if(st === 'travel'){
    if(S.res.energy < TRAVEL_COST){
      btn.textContent = 'محتاج ' + ar(TRAVEL_COST) + ' طاقة — معاك ' + ar(S.res.energy);
      btn.disabled = true; btn.onclick = null;
    }
    else { btn.textContent = 'شوف عالمها — السفر جوه'; btn.onclick = () => openWorld(c.id); }
  } else {
    const parentClosed = c.parent && eraCities().some(x => x.id === c.parent) && !S.cities[c.parent].open;
    btn.textContent = parentClosed ? 'مقفول — افتح ' + CITY[c.parent].name + ' الأول' : 'مقفول — ناقصك وثائق (' + ar(have) + ' من ' + ar(need) + ')';
    btn.disabled = true; btn.onclick = null;
  }
}

function travelTo(id){
  const c = CITY[id];
  if(S.current === id){ W = { city: id }; showScreen('world'); return; }
  if(cityState(id) !== 'travel') return;
  if(S.res.energy < TRAVEL_COST){ toast('الطاقة مش كفاية', 'bad'); return; }
  S.res.energy -= TRAVEL_COST;
  S.res.health = Math.max(0, S.res.health - 5);   // السفر بيتعب: −٥٪ دم
  S.current = id; S.sel = id; S.enTs = now();
  W = { city: id };
  save(); renderTop();
  toast('سافرت لـ' + c.name + ' — ' + ar(TRAVEL_COST) + ' طاقة', 'good');
  showScreen('world');
}

function drawMapLines(){
  const cv = $('#mapLines'), wrap = $('#mapWrap');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = wrap.clientWidth, h = wrap.clientHeight;
  cv.width = Math.round(w*dpr); cv.height = Math.round(h*dpr);
  const g = cv.getContext('2d');
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, w, h);
  const P = id => [CITY[id].x/100*w, CITY[id].y/100*h - 10];
  g.save();
  g.setLineDash([5, 5]);
  g.lineWidth = 1.6;
  const lineList = eraCities();
  lineList.forEach(c => {
    if(!c.parent || !lineList.some(x => x.id === c.parent)) return;
    const a = P(c.parent), b = P(c.id);
    const st = cityState(c.id);
    g.strokeStyle = st === 'open' ? 'rgba(216,176,85,.85)' : st === 'travel' ? 'rgba(243,217,139,.6)' : 'rgba(120,96,58,.45)';
    g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
    const mx = (a[0]+b[0])/2, my = (a[1]+b[1])/2;
    g.setLineDash([]);
    g.fillStyle = st === 'open' ? '#d8b055' : 'rgba(140,112,68,.7)';
    g.fillRect(Math.round(mx)-1, Math.round(my)-1, 3, 3);
    g.setLineDash([5, 5]);
  });
  g.restore();
}

function applyMapTransform(){
  const inner = $('#mapInner');
  inner.style.transform = 'translate(' + mapPanX + 'px,' + mapPanY + 'px) scale(' + mapZoom + ')';
}
$('#mzin').onclick = () => { mapZoom = clamp(mapZoom*1.25, 1, 2.2); applyMapTransform(); };
$('#mzout').onclick = () => { mapZoom = clamp(mapZoom/1.25, 1, 2.2); if(mapZoom === 1){ mapPanX = 0; mapPanY = 0; } applyMapTransform(); };

(function mapDrag(){
  const wrap = $('#mapWrap');
  let drag = null;
  wrap.addEventListener('pointerdown', e => {
    if(e.target.closest('.node') || e.target.closest('.mapzoom')) return;
    drag = { x: e.clientX, y: e.clientY, px: mapPanX, py: mapPanY };
  });
  wrap.addEventListener('pointermove', e => {
    if(!drag) return;
    if(mapZoom <= 1) return;
    mapPanX = drag.px + (e.clientX - drag.x);
    mapPanY = drag.py + (e.clientY - drag.y);
    const mx = (mapZoom - 1) * wrap.clientWidth / 2 + 40;
    const my = (mapZoom - 1) * wrap.clientHeight / 2 + 40;
    mapPanX = clamp(mapPanX, -mx, mx); mapPanY = clamp(mapPanY, -my, my);
    applyMapTransform();
  });
  wrap.addEventListener('pointerup', () => { drag = null; });
  wrap.addEventListener('pointercancel', () => { drag = null; });
})();

let W = null;

function drawScholar(){
  const cv = $('#scholarAv'), g = cv.getContext('2d');
  g.clearRect(0, 0, 24, 24);
  const gr = g.createRadialGradient(12, 9, 2, 12, 15, 17);
  gr.addColorStop(0, '#31240f'); gr.addColorStop(1, '#0f0a06');
  g.fillStyle = gr; g.fillRect(0, 0, 24, 24);
  g.fillStyle = '#5c4620'; g.fillRect(2, 18, 20, 6);
  g.fillStyle = '#9c7d2e'; g.fillRect(4, 17, 16, 7);
  g.fillStyle = '#b3903a'; g.fillRect(7, 17, 10, 7);
  g.fillStyle = '#e8dcc0'; g.fillRect(7, 20, 10, 3);
  g.fillStyle = '#8a6a24'; g.fillRect(11, 20, 2, 3);
  g.fillStyle = '#6b4a26'; g.fillRect(7, 23, 10, 1);
  g.fillStyle = '#2a1c10'; g.fillRect(6, 4, 12, 12);
  g.fillStyle = '#a06b42'; g.fillRect(10, 14, 4, 3);
  g.fillStyle = '#cf9464'; g.fillRect(7, 5, 10, 10);
  g.fillStyle = '#b57a4e'; g.fillRect(7, 13, 10, 2);
  g.fillStyle = '#ddd0b2'; g.fillRect(6, 1, 12, 5);
  g.fillStyle = '#b9a06a'; g.fillRect(6, 4, 12, 2);
  g.fillStyle = '#c9a227'; g.fillRect(6, 5, 12, 1);
  g.fillStyle = '#efe3c6'; g.fillRect(9, 0, 6, 1);
  g.fillStyle = '#3a2c1e'; g.fillRect(9, 7, 2, 1); g.fillRect(13, 7, 2, 1);
  g.fillStyle = '#1a1008'; g.fillRect(9, 9, 2, 2); g.fillRect(13, 9, 2, 2);
  g.fillStyle = '#3a2c1e'; g.fillRect(8, 12, 8, 4);
  g.fillStyle = '#2a2018'; g.fillRect(9, 16, 6, 1);
}

function openWorld(id){
  W = { city: id }; S.sel = id; save();
  showScreen('world');
}

function worldQueue(c, d){
  const st = S.cities[c.id];
  const n = d ? d.questions.length : 0;
  if(!Array.isArray(st.ok) || st.ok.length !== n) st.ok = (d ? d.questions : []).map(() => false);
  return st;
}

function renderWorld(){
  const c = CITY[W ? W.city : S.current];
  const d = cityDoc(c);
  const st = worldQueue(c, d);
  const total = d ? d.questions.length : 0;
  const okCount = st.ok.filter(Boolean).length;
  const isOpen = st.open;
  const here = S.current === c.id;
  const arrived = isOpen || here;
  drawScholar();
  const wEra = eraOfCity(c.id);
  $('#wTitle').innerHTML = c.name + '<small>' + (wEra ? wEra.name : 'عالم المدينة') + (c.id === 'cairo' ? ' · المدينة الأم' : '') + '</small>';
  $('#wScholar').textContent = c.scholar || 'عالم المدينة';
  $('#wRole').textContent = 'عالم مدينة ' + c.name + (c.placeholder ? ' · أسئلته مؤقتة' : '');
  const stEl = $('#wState');
  stEl.textContent = isOpen ? 'مفتوحة ✓' : here ? 'أنت هنا' : 'لسه مسافرتهاش';
  stEl.style.color = (isOpen || here) ? '#8ef08e' : '#c98a4b';
  stEl.style.borderColor = (isOpen || here) ? '#4f7a2c' : '#8a5a22';
  $('#wDocs').textContent = c.docsNeeded ? arCount(c.docsNeeded, 'وثيقة واحدة', 'وثيقتين', 'وثائق') : 'مفيش';
  const pips = $('#wPips'); pips.innerHTML = '';
  const slots = Math.max(1, c.docsNeeded);
  for(let i=0; i<slots; i++){
    const p = document.createElement('span');
    p.className = 'pip' + (i < Math.min(S.docs, slots) ? ' on' : '');
    pips.appendChild(p);
  }
  $('#wCounter').textContent = ar(okCount) + ' من ' + ar(total);
  const area = $('#wQArea'); area.innerHTML = '';
  const btn = $('#worldBtn');
  btn.disabled = false;
  btn.onclick = null;
  btn.hidden = true;

  if(isOpen){
    const box = document.createElement('div');
    box.className = 'panel donebox';
    box.innerHTML = '<div class="big">المدينة مفتوحة ✓</div>' +
      '<div class="s">' + (c.id === 'cairo' ? 'المدينة الأم — مفتوحة من الأول، مش محتاجة وثائق.' : 'جاوبت أسئلة عالم ' + c.name + ' كلها صح، والمدينة اتفتحت ووثيقتها بقت مختمة معاك.') + '</div>' +
      '<div class="s" style="margin-top:6px">عدّاد الإجابات: ' + ar(okCount) + ' من ' + ar(total) + '</div>';
    area.appendChild(box);
    return;
  }

  if(!arrived){
    const box = document.createElement('div');
    box.className = 'panel';
    box.innerHTML = '<div class="s" style="font-size:11.5px;color:#e0b06a;line-height:1.9">' +
        'إنت لسه في ' + CITY[S.current].name + '. السؤال والأجوبة بيظهروا بعد ما تدفع الطاقة وتسافر.' +
      '</div>' +
      '<div class="s" style="font-size:10.6px;color:#a9977a;line-height:1.8;margin-top:5px">' +
        'السفر: ' + ar(TRAVEL_COST) + ' طاقة · معاك ' + ar(S.res.energy) + ' من ' + ar(EN_MAX) +
      '</div>';
    area.appendChild(box);
    btn.hidden = false;
    if(S.res.energy < TRAVEL_COST){
      btn.textContent = 'الطاقة مش كفاية — محتاج ' + ar(TRAVEL_COST);
      btn.disabled = true;
    } else {
      btn.textContent = 'سافر — ' + ar(TRAVEL_COST) + ' طاقة';
      btn.onclick = () => travelTo(c.id);
    }
    return;
  }

  const qi = st.ok.findIndex(v => !v);
  const q = d.questions[qi];
  const card = document.createElement('div');
  card.className = 'panel';
  card.innerHTML = '<div class="q-progress"><span class="q-num">سؤال ' + ar(qi+1) + ' من ' + ar(total) + '</span><div class="dots">' +
    st.ok.map(v => '<span class="dot ' + (v ? 'ok' : '') + '"></span>').join('') + '</div></div>' +
    '<div class="wq">' + q.q + '</div>';
  const opts = document.createElement('div');
  const fb = document.createElement('div');
  fb.className = 'feedback hidden';
  q.a.forEach((txt, i) => {
    const b = document.createElement('button');
    b.className = 'opt'; b.textContent = txt;
    b.onclick = () => answerWorld(c, d, st, qi, i, b, opts, fb);
    opts.appendChild(b);
  });
  card.appendChild(opts);
  card.appendChild(fb);
  if(c.placeholder){
    const tag = document.createElement('div');
    tag.className = 'wtag';
    tag.textContent = 'سؤال مؤقت — بيتبدّل بأسئلة المنهج';
    card.appendChild(tag);
  }
  area.appendChild(card);
}

function answerWorld(c, d, st, qi, i, btn, box, fb){
  const q = d.questions[qi];
  [...box.querySelectorAll('.opt')].forEach(o => o.disabled = true);
  if(i === q.c){
    st.ok[qi] = true;
    st.correct = st.ok.filter(Boolean).length;
    btn.classList.add('ok');
    fb.className = 'feedback ok';
    fb.innerHTML = '<b>صح.</b> ' + q.why;
    const done = st.ok.every(Boolean);
    save();
    $('#wCounter').textContent = ar(st.ok.filter(Boolean).length) + ' من ' + ar(d.questions.length);
    renderVitals();
    setTimeout(() => { if(done) openCity(c.id); else renderWorld(); }, done ? 750 : 1000);
  } else {
    btn.classList.add('bad');
    [...box.querySelectorAll('.opt')][q.c].classList.add('ok');
    fb.className = 'feedback bad';
    fb.innerHTML = '<b>غلط.</b> ' + q.why + '<br>السؤال هيفضل مكانه — محاولة واحدة اتخصمت.';
    save();
    renderVitals();
    setTimeout(() => { if(S.res.energy < TRY_COST) renderWorld(); }, 1600);
  }
}

async function openCity(id){
  const c = CITY[id];
  const st = S.cities[id];
  const d = cityDoc(c);
  st.open = true;
  S.docs += 1;
  if(d){ S.stamped[d.id] = true; S.owned[d.id] = true; }
  S.res.energy = EN_MAX;
  if(!S.bag.includes('land-1')) S.bag.push('land-1');
  else S.res.gold += 5;
  save();
  await stamp('المدينة اتفتحت', c.name + ' · وثيقة +١');
  toast(c.name + ' مفتوحة · وثيقة مختمة +١ · الطاقة اتملت', 'good');
  renderTop(); renderWorld();
}

const CARD_BACK = {
  common: "data:image/png;base64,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",
  rare:   "data:image/png;base64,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",
  epic:   "data:image/png;base64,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",
  legend: "data:image/png;base64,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"
};
const RARITY = {
  common: { name: 'عادية',  lvl: 1 },
  rare:   { name: 'نادرة',  lvl: 2 },
  legend: { name: 'أثرية',  lvl: 3 }
};
const RARITY_KEYS = ['common', 'rare', 'legend'];
const RARITY_COLOR = { common: '#8e99a6', rare: '#3f9bff', legend: '#ffb028' };

function rarityByPrice(p){
  if(!p || p <= 3) return 'common';
  if(p <= 5) return 'rare';
  if(p >= 7) return 'legend';
  return 'rare';
}
function rarityOfDoc(d){
  const r = (d && d.rarity) || rarityByPrice(d ? (d.price || 0) : 0);
  return r === 'epic' ? 'legend' : r;
}

function rarityOfBook(bk){
  if(!bk) return 'common';
  let best = 1;
  bookDocs(bk).forEach(d => { best = Math.max(best, RARITY[rarityOfDoc(d)].lvl); });
  return RARITY_KEYS[best - 1];
}
function rarityOfCard(c){
  if(c && RARITY[c.rarity]) return c.rarity;
  const t = (c && c.tier) || '';
  if(t.indexOf('أسطور') >= 0) return 'legend';
  if(t.indexOf('ملحم') >= 0) return 'epic';
  if(t.indexOf('نادر') >= 0) return 'rare';
  return 'common';
}
function rarityOfLot(lot){
  if(lot && lot.item && lot.item.kind === 'book'){
    const bk = CUR_BOOKS.find(b => b.id === lot.item.bookId);
    if(bk) return rarityOfBook(bk);
  }
  const s = lot ? (lot.start || 0) : 0;
  return s >= 11 ? 'epic' : (s >= 9 ? 'rare' : 'common');
}

function holoLayer(){
  const w = document.createElement('div'); w.className = 'holo';
  const a = document.createElement('i'); a.className = 'h1';
  const b = document.createElement('i'); b.className = 'h2';
  w.appendChild(a); w.appendChild(b);
  return w;
}
function bindHolo(el){
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect();
    if(!r.width || !r.height) return;
    el.style.setProperty('--hx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
    el.style.setProperty('--hy', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
  }, { passive: true });
  el.addEventListener('pointerleave', () => {
    el.style.removeProperty('--hx'); el.style.removeProperty('--hy');
  }, { passive: true });
}

function ygoCard(o){
  const key = RARITY[o.rarity] ? o.rarity : 'common';
  const lvRaw = Number(o.lv) || 0;
  const lv = lvRaw > 0 ? Math.max(1, Math.min(5, lvRaw)) : 0;
  const el = document.createElement('div');
  el.className = 'ygo r-' + key + (lv ? ' lv-' + lv : '') + (o.disabled ? ' dis' : '') + (o.isNew ? ' new' : '');
  const inner = document.createElement('div'); inner.className = 'ygoinner';

  const f = document.createElement('div'); f.className = 'ygof';
  const top = document.createElement('div'); top.className = 'toprow';
  const sp = document.createElement('div'); sp.className = 'sp';
  f.appendChild(top);
  if(o.family){ const fam = document.createElement('div'); fam.className = 'cfam' + (o.noClamp ? ' fit1' : ''); fam.textContent = o.family; f.appendChild(fam); }
  const nm = document.createElement('div'); nm.className = 'nm' + (o.noClamp ? ' fit1' : ''); nm.textContent = o.name || '';
  const gem = document.createElement('i'); gem.className = 'gem'; nm.appendChild(gem); f.appendChild(nm);
  const rb = document.createElement('div'); rb.className = 'crbar'; rb.textContent = o.rbar || RARITY[key].name; f.appendChild(rb);
  const art = document.createElement('div'); art.className = 'art';
  const artIm = iconImg(o.icon || 'plots', 40);
  artIm.style.width = '100%'; artIm.style.height = '100%';
  art.appendChild(artIm);
  const tKind = (o.type === undefined) ? 'card' : o.type;
  if(tKind) art.insertAdjacentHTML('beforeend', typeChipHTML(tKind));
  f.appendChild(art);
  if(o.desc){
    const ds = document.createElement('div'); ds.className = 'cdesc fit2'; ds.textContent = o.desc;
    if(o.descShort) ds.dataset.short = o.descShort;
    f.appendChild(ds);
  }
  if(o.meta){ const mt = document.createElement('div'); mt.className = 'mt'; mt.textContent = o.meta; f.appendChild(mt); }
  if(o.effect){ const ef = document.createElement('div'); ef.className = 'ceff' + (o.noClamp ? ' fit1' : ''); ef.textContent = o.effect; f.appendChild(ef); }
  if(lv){ const lvb = document.createElement('div'); lvb.className = 'clv'; lvb.textContent = 'Lv' + ar(lv); top.appendChild(lvb); }
  if(o.badge && String(o.badge).trim() && !/^×\s*[٠0]$/.test(String(o.badge).trim())){
    const b = document.createElement('div'); b.className = 'bd ' + (o.badgeClass || ''); b.textContent = o.badge; top.appendChild(b); }
  top.appendChild(sp);
  if(o.onInfo){
    const q = document.createElement('button'); q.className = 'cq'; q.type = 'button'; q.textContent = '؟';
    q.setAttribute('aria-label', 'شرح');
    q.onclick = ev => { ev.stopPropagation(); o.onInfo(); };
    top.appendChild(q);
  }
  if(o.isNew){ const nw = document.createElement('div'); nw.className = 'nw'; nw.textContent = 'جديد'; f.appendChild(nw); }
  const cn = document.createElement('div'); cn.className = 'cn'; f.appendChild(cn);
  f.appendChild(holoLayer());

  const bk = document.createElement('div'); bk.className = 'ygob';
  const im = document.createElement('img'); im.alt = ''; im.src = CARD_BACK[key]; bk.appendChild(im);
  if(lv){ const blv = document.createElement('div'); blv.className = 'blv'; blv.textContent = 'Lv' + ar(lv); bk.appendChild(blv); }
  bk.appendChild(holoLayer());

  inner.appendChild(f); inner.appendChild(bk);
  el.appendChild(inner);
  el.tabIndex = 0; el.setAttribute('role', 'button');
  el.onclick = () => {
    if(o.noFlip){ if(o.onTap) o.onTap(el); return; }
    el.classList.toggle('flip'); if(o.seenKey) markSeen(o.seenKey, el); if(o.onTap) o.onTap(el);
  };
  el.addEventListener('keydown', ev => {
    if(ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); el.click(); }
  });
  bindHolo(el);
  return el;
}

function cardLv(id){ return Math.max(0, Math.min(5, (S.cards && S.cards[id]) || 0)); }
function cardLevel(c, lv){
  const n = Math.max(1, Math.min(5, lv || cardLv(c.id) || 1));
  return (c.levels && c.levels[n - 1]) || { lv: n, effect: c.effect || '', apply: c.apply || {} };
}

function familyForDoc(d){
  const s = ((d && d.subject) || '') + ' ' + ((d && d.lesson) || '');
  if(/عربي/.test(s)) return 'knowledge';
  if(/رياضيات|حساب/.test(s)) return 'build';
  if(/دين|فقه|زكاة|طهارة/.test(s)) return 'rule';
  if(/تاريخ|جغرافيا|دراسات/.test(s)) return 'market';
  if(/جسم|طب|صحة/.test(s)) return 'health';
  if(/مادة|طاقة|ماء|مياه/.test(s)) return 'water';
  if(/تكنولوجيا|حاسib|حاسوب/.test(s)) return 'build';
  return 'land';
}
const CARD_FAMS = () => CONTENT.cardFamilies || [];
function famCards(fid){ return CONTENT.cards.filter(c => c.familyId === fid); }
const DRAW_ODDS = [{ t: 'legend', p: 10 }, { t: 'rare', p: 30 }, { t: 'common', p: 60 }];
function drawCard(fid){
  const fam = CARD_FAMS().find(f => f.id === fid) || CARD_FAMS()[0];
  const roll = Math.random() * 100;
  let acc = 0, tier = 'common';
  for(const o of DRAW_ODDS){ acc += o.p; if(roll < acc){ tier = o.t; break; } }
  const order = ['common', 'rare', 'legend'];
  let idx = order.indexOf(tier);
  let pool = famCards(fam.id).filter(c => c.tier === order[idx]);

  while(pool.every(c => (S.cards[c.id] || 0) > 0) && idx < order.length - 1){
    idx++; pool = famCards(fam.id).filter(c => c.tier === order[idx]);
  }
  const pick = pool[Math.floor(Math.random() * pool.length)] || famCards(fam.id)[0];
  S.cards[pick.id] = (S.cards[pick.id] || 0) + 1;
  save();
  return { card: pick, tier: pick.tier, fam: fam };
}
function cardRarity(c){ return (c && RARITY[c.rarity]) ? c.rarity : rarityOfCard(c); }

function markSeen(key, el){
  if(!S.seen) S.seen = {};
  if(S.seen[key]) return;
  S.seen[key] = 1; save();
  if(el) el.classList.remove('new');
}
function ygoEmpty(label){
  const el = document.createElement('div'); el.className = 'ygo empty';
  const p = document.createElement('div'); p.className = 'plus'; p.textContent = '+';
  const l = document.createElement('div'); l.className = 'lbl'; l.textContent = label || 'فاضي';
  el.appendChild(p); el.appendChild(l);
  return el;
}

function gridCols(){
  const w = window.innerWidth;
  return w >= 1100 ? 5 : (w >= 760 ? 4 : 3);
}
function ygoPad(grid, shown, label){
  const cols = gridCols();
  const total = Math.max(cols * 2, Math.ceil((shown + 1) / cols) * cols);
  for(let i = 0; i < total - shown; i++) grid.appendChild(ygoEmpty(label));
}

let bagTab = 'cards';

function bagPending(){
  return DOCS.filter(d => d.origin === 'curriculum' && S.owned[d.id] && !S.entered[d.id] && !S.stamped[d.id]);
}

function openFromBag(d){
  markSeen('doc:' + d.id, null);
  const tab = CUR_TABS.find(t => docsOfTab(t.id).some(x => x.id === d.id));
  if(tab) curTab = tab.id;
  const bk = booksOfTab(curTab).find(b => (b.docs || []).indexOf(d.id) >= 0);
  curBook = bk || null;
  showScreen('curriculum');
  renderCurriculum(true);
  setTimeout(() => openDocument(d), 90);
}
function openBag(){ showScreen('bag'); }
function rarityLegend(){
  const w = document.createElement('div'); w.className = 'rlegend';
  RARITY_KEYS.forEach(k => {
    const s = document.createElement('span');
    const dot = document.createElement('i'); dot.style.background = RARITY_COLOR[k];
    s.appendChild(dot);
    s.appendChild(document.createTextNode(RARITY[k].name));
    w.appendChild(s);
  });
  return w;
}
function renderBagTab(){
  const counts = {};
  S.bag.forEach(id => { counts[id] = (counts[id] || 0) + 1; });
  const cards = Object.keys(counts).map(id => CONTENT.cards.find(c => c.id === id)).filter(Boolean);
  {
    const nc = ownedCardCount(), nd = bagPending().length;
    const cnt = $('#bagCount');
    if(cnt) cnt.innerHTML =
      '<span class="cnt c-cards' + (nc ? '' : ' off') + '">' +
        (nc ? '<b>' + ar(nc) + '</b><i>كارت</i>' : '<i>مفيش كروت</i>') + '</span>' +
      '<span class="cnt c-docs' + (nd ? '' : ' off') + '">' +
        (nd ? '<b>' + ar(nd) + '</b><i>وثيقة مستنية</i>' : '<i>مفيش وثائق</i>') + '</span>';
  }
  const bg = $('#bagGold'); if(bg) bg.innerHTML = 'ذهب <b style="color:#f6dfa4">' + ar(S.res.gold) + '</b>';
  $('#tabCards').classList.toggle('on', bagTab === 'cards');
  $('#tabDocs').classList.toggle('on', bagTab === 'docs');
  $('#tabColl').classList.toggle('on', bagTab === 'coll');
  const body = $('#bagBody'); body.innerHTML = '';
  if(bagTab === 'cards'){
    const owned = Object.keys(S.cards || {}).map(id => CONTENT.cards.find(c => c.id === id)).filter(Boolean);
    const grid = document.createElement('div'); grid.className = 'ygogrid';
    owned.forEach(c => {
      const n = S.cards[c.id];
      const cell = document.createElement('div'); cell.className = 'ygocell';
      cell.appendChild(ygoCard({
        icon: c.icon || 'plots', family: 'عائلة ' + c.family, name: c.name,
        rbar: RARITY[c.tier].name, meta: c.short || c.desc, effect: c.sfx || c.effect,
        badge: n > 1 ? '×' + ar(n) : '', rarity: c.tier, lv: Math.max(1, Math.min(5, n)), onInfo: () => cardInfo(c),
        isNew: !(S.seen && S.seen['card:' + c.id]), seenKey: 'card:' + c.id
      }));
      const cbar = document.createElement('div'); cbar.className = 'ygobtns';
      const cb = document.createElement('button'); cb.className = 'ygobtn buy'; cb.textContent = 'استخدم';
      cb.onclick = () => cardUse(c);
      const sb = document.createElement('button'); sb.className = 'ygobtn'; sb.textContent = 'شرح';
      sb.onclick = () => cardInfo(c);
      cbar.appendChild(cb); cbar.appendChild(sb); cell.appendChild(cbar);
      grid.appendChild(cell);
    });
    ygoPad(grid, owned.length, 'فاضي — لسه ما سحبتش كارت');
    body.appendChild(grid);
    body.appendChild(rarityLegend());
    const noteC = document.createElement('div'); noteC.className = 'empty';
    noteC.textContent = owned.length ? 'دوس على الكارت يتقلب ويوريك ضهره. «؟» بيفتح الشرح والأفعال: استخدم · استبدل · انهب.' : 'مفيش كروت لسه — الكارت بييجي من سحب بعد ختم وثيقة أو كتاب.';
    body.appendChild(noteC);
    $('#bagNote').textContent = 'الكارت بييجي من الوثائق والكتب والغنيمة والوحوش — والتلاتة اللي بعدهم لسه محتاجين قواعدهم.';
  } else if(bagTab === 'coll'){
    CARD_FAMS().forEach(f => {
      const row = document.createElement('div'); row.className = 'famrow';
      const h5 = document.createElement('h5');
      const got = famCards(f.id).filter(c => S.cards && S.cards[c.id]).length;
      h5.innerHTML = 'عائلة ' + f.name + ' <i>' + ar(got) + ' من ' + ar(famCards(f.id).length) + '</i>';
      row.appendChild(h5);
      const strip = document.createElement('div'); strip.className = 'strip still';
      famCards(f.id).forEach(c => {
        const owned = !!(S.cards && S.cards[c.id]);
        strip.appendChild(ygoCard({
          icon: c.icon || 'plots', family: 'عائلة ' + c.family, name: c.name,
          rbar: RARITY[c.tier].name, meta: c.short || c.desc, effect: owned ? (c.sfx || c.effect) : 'لسه ما جالكش',
          badge: owned ? '' : 'مقفول', badgeClass: 'off', rarity: c.tier, disabled: !owned,
          lv: owned ? Math.max(1, Math.min(5, S.cards[c.id])) : 0, onInfo: () => cardInfo(c)
        }));
      });
      row.appendChild(strip); body.appendChild(row);
    });
    body.appendChild(rarityLegend());
    const note = document.createElement('div'); note.className = 'empty';
    note.textContent = 'المجموعة: ٧ عائلات × ٦ كروت = ٤٢ كارت، كل عائلة فيها طبقتين عادية وطبقتين نادرة وطبقتين أثرية.';
    body.appendChild(note);
    $('#bagNote').textContent = 'معاك ' + ar(Object.keys(S.cards || {}).length) + ' من ' + ar(CONTENT.cards.length) + ' كارت في المجموعة.';
  } else {
    const pending = bagPending();
    const grid = document.createElement('div'); grid.className = 'ygogrid';
    pending.forEach(d => {
      const cell = document.createElement('div'); cell.className = 'ygocell';
      cell.appendChild(ygoCard({
        icon: 'curriculum', family: 'مادة ' + d.subject, name: d.title,
        rbar: RARITY[rarityOfDoc(d)].name, meta: d.lesson || 'وثيقة منهج',
        effect: ar(d.questions.length) + ' أسئلة', badge: 'مستنية الفتح', badgeClass: 'warn',
        rarity: rarityOfDoc(d), onInfo: () => docInfo(d),
        isNew: !(S.seen && S.seen['doc:' + d.id]), seenKey: 'doc:' + d.id
      }));
      const bar = document.createElement('div'); bar.className = 'ygobtns';
      const bb = document.createElement('button'); bb.className = 'ygobtn buy'; bb.textContent = 'افتح في المذاكرة';
      bb.onclick = () => openFromBag(d);
      bar.appendChild(bb); cell.appendChild(bar);
      grid.appendChild(cell);
    });
    ygoPad(grid, pending.length, 'فاضي — مستني وثيقة');
    body.appendChild(grid);
    const note = document.createElement('div'); note.className = 'empty';
    note.textContent = pending.length
      ? 'أول ما تفتح الوثيقة من هنا تروح للمذاكرة وتكمل هناك: أسئلة ← ختم ← كارت.'
      : 'مفيش وثائق مستنية الفتح. أي وثيقة اشتريتها وفتحتها بقت في المذاكرة.';
    body.appendChild(note);
    $('#bagNote').textContent = 'مستنية الفتح: ' + ar(pending.length) + ' · مختمة: ' + ar(DOCS.filter(d => S.stamped[d.id]).length);
  }
}
$('#tabCards').onclick = () => { bagTab = 'cards'; renderBagTab(); };
$('#tabDocs').onclick = () => { bagTab = 'docs'; renderBagTab(); };
$('#tabColl').onclick = () => { bagTab = 'coll'; renderBagTab(); };
$('#navCity').onclick = () => showScreen('city');
$('#navBag').onclick = () => openBag();

const MKT = CONTENT.market;
const mktItem = id => MKT.items.find(i => i.id === id) || null;

function buyRes(id){
  const it = mktItem(id);
  if(!it || it.currency) return;
  const pr = livePrice(it);
  if(S.res.gold < pr.buy){ toast('الذهب مش كفاية — محتاج ' + ar(pr.buy), 'bad'); return; }
  S.res.gold -= pr.buy;
  S.res[id] = (S.res[id] || 0) + 1;
  S.deals = (S.deals || 0) + 1;
  save(); renderTop(); renderMarket(); renderTasks();
  toast('اشتريت ' + it.name + ' · −' + ar(pr.buy) + ' ذهب', 'good');
}
function sellRes(id){
  const it = mktItem(id);
  if(!it || it.currency) return;
  if((S.res[id] || 0) <= 0){ toast('مفيش ' + it.name + ' في المخزن', 'bad'); return; }
  const pr = livePrice(it);
  S.res[id] -= 1;
  S.res.gold += pr.sell;
  S.deals = (S.deals || 0) + 1;
  save(); renderTop(); renderMarket(); renderTasks();
  toast('بعت ' + it.name + ' · +' + ar(pr.sell) + ' ذهب', 'good');
}

let mkTab = 'res';
const MK_TABS = [
  { id: 'res',     name: 'الموارد', icon: 'res' },
  { id: 'books',   name: 'الكتب',   icon: 'books' },
  { id: 'auction', name: 'المزاد',  icon: 'auction' }
];
const MK_SUB = {
  res: 'سوق الموارد · الأسعار بتتغير كل ٨ دقايق',
  books: 'سوق الكتب · الكتاب كله بسعر أقل، ووثائقه تروح الحقيبة',
  auction: 'المزاد · أعلى مزايدة وقت الإغلاق تاخد الحاجة'
};
function setMkTab(id){ mkTab = id; mktBook = null; renderMarket(); }
function renderMkTabs(){
  const strip = $('#mkTabs'); if(!strip) return;
  strip.innerHTML = '';
  MK_TABS.forEach(t => {
    const b = document.createElement('button');
    b.className = 'mtab' + (t.id === mkTab ? ' on' : '');
    b.dataset.mk = t.id;
    b.appendChild(iconImg(t.icon, 18));
    const nm = document.createElement('span'); nm.textContent = t.name; b.appendChild(nm);
    b.onclick = () => setMkTab(t.id);
    strip.appendChild(b);
  });
}
function renderMarket(){
  renderTop();                 // البانر والشريط العلوي بيقروا من نفس S.res.gold
  renderMkTabs();
  const sub = $('#mkSub'); if(sub) sub.textContent = MK_SUB[mkTab] || '';
  if(mkTab === 'auction') settleAuction();
  if(mkTab === 'books') renderBookMarket();
  else if(mkTab === 'auction') renderAuction();
  else renderResMarket();
}

const PRICE_MS = 8 * 60 * 1000;
const hashStr = s => { let v = 0; for(let i = 0; i < s.length; i++) v = (v * 31 + s.charCodeAt(i)) % 9973; return v; };
const pricePhase = () => Math.floor(now() / PRICE_MS);
function priceMul(id, ph){
  const seed = ((ph * 37 + hashStr(id)) % 360) / 360;
  return 1 + 0.30 * Math.sin(seed * Math.PI * 2);
}
function livePrice(it, ph){
  if(!it || it.currency) return { buy: 0, sell: 0, dir: 0 };
  const p = (ph === undefined) ? pricePhase() : ph;
  const buy = Math.max(1, Math.round(it.buy * priceMul(it.id, p)));
  const sell = Math.max(1, Math.round(buy * 0.58));
  const prev = Math.max(1, Math.round(it.buy * priceMul(it.id, p - 1)));
  return { buy, sell, dir: buy > prev ? 1 : (buy < prev ? -1 : 0) };
}


function buyBook(bk){
  const left = bookDocs(bk).filter(d => !S.owned[d.id]);
  if(!left.length){ toast('الكتاب ده معاك خلاص'); return; }
  const price = bookPriceNow(bk);
  if(S.res.gold < price){ toast('الذهب مش كفاية — محتاج ' + ar(price), 'bad'); return; }
  S.res.gold -= price;
  left.forEach(d => { S.owned[d.id] = true; });
  S.deals = (S.deals || 0) + 1;
  save(); renderTop(); renderMarket(); renderTasks();
  toast('اشتريت «' + bk.name + '» · −' + ar(price) + ' ذهب — ' + ar(left.length) + ' وثيقة في الحقيبة', 'good');
}
function renderBookMarket(){
  const box = $('#mktScroll'); if(!box) return;
  if(mktBook){ renderMarketBook(mktBook); return; }
  box.innerHTML = '';
  $('#mktGold').innerHTML = 'ذهب <b style="color:#f6dfa4">' + ar(S.res.gold) + '</b>';
  CUR_TABS.forEach(t => {
    const list = CUR_BOOKS.filter(b => b.tab === t.id);
    if(!list.length) return;
    const hd = document.createElement('div'); hd.className = 'mkhead'; hd.textContent = t.name;
    box.appendChild(hd);
    const grid = document.createElement('div'); grid.className = 'bgrid';
    list.forEach(bk => grid.appendChild(bookObj(bk, t, { after: () => { mktBook = bk; renderMarketBook(bk); } })));
    box.appendChild(grid);
  });
  const note = document.createElement('div'); note.className = 'empty';
  note.textContent = 'الكتاب بيوصل كله مرة واحدة، ووثائقه بتروح الحقيبة وتفتحها من هناك لما تكون جاهز.';
  box.appendChild(note);
}

let mktBook = null;
function renderMarketBook(bk){
  const box = $('#mktScroll'); if(!box) return;
  box.innerHTML = '';
  $('#mktGold').innerHTML = 'ذهب <b style="color:#f6dfa4">' + ar(S.res.gold) + '</b>';
  const t = CUR_TABS.find(x => x.id === bk.tab) || { id: bk.tab, name: '' };
  renderBookView(box, t, {
    book: bk,
    backLabel: 'رجوع للسوق',
    onBack: () => { mktBook = null; renderBookMarket(); },
    refresh: () => { if(mktBook) renderMarketBook(mktBook); else renderBookMarket(); }
  });
}

const AUC_MS = 12 * 60 * 1000;     // الجولة ١٢ دقيقة
const AUC_N = 3;                   // ٣ عناصر في الجولة
const AUC_STEP_MS = 45 * 1000;     // مزايد تاني بيرفع كل ٤٥ ثانية
let AUC_TIMER = null;
const aucRound = () => Math.floor(now() / AUC_MS);
const aucLeft = () => (aucRound() + 1) * AUC_MS - now();
const mod = (a, n) => (((a % n) + n) % n);
function aucBookItem(bk){
  const base = Math.max(6, Math.round(bookPriceNow(bk) * 0.7));
  return { kind: 'book', bookId: bk.id, name: bk.name, sub: bk.sub || '', icon: 'books', base: base };
}
const AUC_RES = [
  { kind: 'res', resId: 'wood',  amount: 20, name: 'حمولة خشب',  sub: '٢٠ خشب',  icon: 'wood',  base: 9 },
  { kind: 'res', resId: 'brick', amount: 20, name: 'حمولة طوب',  sub: '٢٠ طوب',  icon: 'brick', base: 10 },
  { kind: 'res', resId: 'iron',  amount: 12, name: 'حمولة حديد', sub: '١٢ حديد', icon: 'iron',  base: 11 },
  { kind: 'res', resId: 'food',  amount: 30, name: 'حمولة طعام', sub: '٣٠ طعام', icon: 'food',  base: 8 }
];
function aucLotsFor(r){
  const books = CUR_BOOKS.filter(bk => bookDocs(bk).some(d => !S.owned[d.id]));
  const out = [];
  for(let i = 0; i < AUC_N; i++){
    const item = (i === AUC_N - 1 || !books.length)
      ? AUC_RES[mod(r + i, AUC_RES.length)]
      : aucBookItem(books[mod(r * 3 + i * 5, books.length)]);
    const base = item.base || 8;
    const key = 'r' + r + '-' + i;
    const top = Math.round(base * 2.2);
    const frac = 0.32 + 0.58 * ((hashStr(key) % 100) / 100);
    const ceiling = Math.max(base + 2, Math.round(base + (top - base) * frac));
    out.push({ key: key, item: item, start: base, max: top, ceiling: ceiling, step: Math.max(1, Math.round(base * 0.10)) });
  }
  return out;
}
const aucLots = () => aucLotsFor(aucRound());
function aucRival(lot){
  const elapsed = now() - aucRound() * AUC_MS;
  const ticks = Math.floor(elapsed / AUC_STEP_MS);
  return Math.min(lot.ceiling, lot.start + lot.step * ticks);
}
function aucMine(lot){ return (S.auction.bids && S.auction.bids[lot.key]) || 0; }

function aucHold(){
  const b = (S.auction && S.auction.bids) || {};
  let s = 0; Object.keys(b).forEach(k => { s += b[k] || 0; });
  return s;
}
function aucWithdrawn(){ return !!S.auction && S.auction.out === aucRound(); }
function openWithdraw(){
  if(aucWithdrawn()) return;
  const hold = aucHold();
  const body = $('#wdBody');
  body.textContent = hold
    ? 'هتخرج من الجولة الحالية فورًا، ويرجعلك ' + ar(hold) + ' ذهب محجوز كله. مش هتقدر تزايد تاني غير في الجولة الجديدة.'
    : 'هتخرج من الجولة الحالية فورًا. مفيش ذهب محجوز ليك دلوقتي، فمفيش حاجة هترجع. مش هتقدر تزايد تاني غير في الجولة الجديدة.';
  $('#wdNote').textContent = 'الجولة الجديدة بعد ' + fmtDur(aucLeft());
  show('#wdSheet');
}
function closeWithdraw(){ hide('#wdSheet'); }
function aucWithdraw(){
  if(aucWithdrawn()) return;
  const hold = aucHold();
  if(hold) S.res.gold += hold;
  S.auction.bids = {};
  S.auction.out = aucRound();
  save(); renderTop(); renderMarket();
  toast(hold ? 'خرجت من الجولة · رجعلك ' + ar(hold) + ' ذهب' : 'خرجت من الجولة', 'good');
}

let DRAW_FAM = null;
function oddsRows(fid){
  const box = $('#drawOdds'); if(!box) return;
  box.innerHTML = '';
  DRAW_ODDS.forEach(o => {
    const n = famCards(fid).filter(c => c.tier === o.t).length;
    const owned = famCards(fid).filter(c => c.tier === o.t && (S.cards[c.id] || 0) > 0).length;
    const row = document.createElement('div'); row.className = 'oddrow';
    row.innerHTML = '<span class="on" style="color:' + RARITY_COLOR[o.t] + '">' + RARITY[o.t].name + '</span>' +
      '<span class="obar"><i style="width:' + o.p + '%;background:' + RARITY_COLOR[o.t] + '"></i></span>' +
      '<span class="op">' + ar(o.p) + '٪</span>' +
      '<span class="oc">' + ar(owned) + '/' + ar(n) + '</span>';
    box.appendChild(row);
  });
}
function openDraw(fid, from){
  DRAW_FAM = fid || 'land';
  const fam = CARD_FAMS().find(f => f.id === DRAW_FAM) || CARD_FAMS()[0];
  $('#drawFrom').textContent = from || 'ختم وثيقة';
  $('#drawFam').textContent = 'عائلة ' + fam.name;
  $('#drawHint').textContent = 'نسب المكسب ظاهرة قبل السحب — الطبقات التلاتة لكل عائلة.';
  $('#drawRes').innerHTML = '';
  $('#drawGo').disabled = false;
  $('#drawGo').textContent = 'اسحب';
  oddsRows(DRAW_FAM);
  show('#drawSheet');
}
function doDraw(){
  const res = drawCard(DRAW_FAM);
  oddsRows(DRAW_FAM);
  const box = $('#drawRes'); box.innerHTML = '';
  const el = ygoCard({
    icon: res.card.icon, family: 'عائلة ' + res.card.family, name: res.card.name,
    rbar: RARITY[res.card.tier].name, meta: res.card.short || res.card.desc, effect: res.card.sfx || res.card.effect,
    rarity: res.card.tier, lv: Math.max(1, Math.min(5, S.cards[res.card.id] || 1)), isNew: true, onInfo: () => cardInfo(res.card)
  });
  box.appendChild(el);
  $('#drawGo').disabled = true;
  $('#drawGo').textContent = 'الكارت في الحقيبة ✓';
  renderTop(); renderBagTab();
  toast('كسبت «' + res.card.name + '» · ' + RARITY[res.card.tier].name, 'good');
}
$('#drawGo').onclick = () => { if(!$('#drawGo').disabled) doDraw(); };
$('#drawDone').onclick = () => hide('#drawSheet');
$('#drawSheet').onclick = e => { if(e.target && e.target.id === 'drawSheet') hide('#drawSheet'); };

function cardInfo(c){
  const owned = (S.cards && S.cards[c.id]) || 0;
  $('#infKind').textContent = 'كارت · ' + RARITY[cardRarity(c)].name;
  $('#infFrom').textContent = 'عائلة ' + c.family;
  $('#infName').textContent = c.name;
  $('#infBody').innerHTML =
    '<p>' + (c.desc || '') + '</p>' +
    '<p><b>بيتعمل بيه:</b> ' + (c.use || '') + '</p>' +
    '<p><b>تأثيره:</b> ' + (c.effect || '') + (c.props ? ' · <b>خصائص:</b> ' + c.props : '') + '</p>' +
    '<p><b>المستوى:</b> ' + ar(Math.min(5, owned)) + ' من ٥ — كل نسخة زيادة من نفس الكارت بترفع مستواه، والمستوى بيقوّي إطاره وتوهجه والهولو، وهو حاجة لوحده غير الطبقة.</p>' +
    '<p><b>بيجيلك منين:</b> سحب من عائلة ' + c.family + ' بعد ختم وثيقة أو كتاب من المادة. معاك ' + ar(owned) + ' نسخة.</p>' +
    '<div class="ygobtns" style="gap:6px;margin-top:8px">' +
      '<button class="ygobtn buy" id="actUse" style="padding:8px 0">استخدم</button>' +
      '<button class="ygobtn" id="actSwap" style="padding:8px 0">استبدل</button>' +
      '<button class="ygobtn" id="actRob" style="padding:8px 0" disabled>انهب</button>' +
    '</div>' +
    '<div class="cost-note" style="margin-top:6px;text-align:center">«استبدل»: بياخد الكارت ده من إيدك ويديك كارت عشوائي من <b>نفس الطبقة</b> في <b>عائلة تانية</b>. «انهب» محتاج قواعد الوحوش، لسه مش متاح.</div>';
  show('#infoSheet');
  const u = document.getElementById('actUse'), s = document.getElementById('actSwap');
  if(u) u.onclick = () => cardUse(c);
  if(s) s.onclick = () => cardSwap(c);
}
function cardUse(c){
  if(!(S.cards[c.id] > 0)){ toast('مفيش نسخة من الكارت ده', 'bad'); return; }
  S.cards[c.id]--; if(!S.cards[c.id]) delete S.cards[c.id];
  save(); hide('#infoSheet'); renderBagTab(); renderTop();
  toast('«' + c.name + '» اتحط في المدينة', 'good');
}
function cardSwap(c){
  if(!(S.cards[c.id] > 0)){ toast('مفيش نسخة من الكارت ده', 'bad'); return; }
  S.cards[c.id]--; if(!S.cards[c.id]) delete S.cards[c.id];
  const others = CONTENT.cards.filter(x => x.tier === c.tier && x.familyId !== c.familyId);
  const pick = others[Math.floor(Math.random() * others.length)] || c;
  S.cards[pick.id] = (S.cards[pick.id] || 0) + 1;
  save(); hide('#infoSheet'); renderBagTab(); renderTop();
  toast('استبدلت «' + c.name + '» بـ«' + pick.name + '»', 'good');
}
function docInfo(d){
  const bk = (typeof CUR_BOOKS !== 'undefined' ? CUR_BOOKS : []).find(b => bookDocs(b).some(x => x.id === d.id));
  const done = !!S.stamped[d.id];
  $('#infKind').textContent = 'وثيقة · ' + RARITY[rarityOfDoc(d)].name;
  $('#infFrom').textContent = 'مادة ' + (d.subject || '');
  $('#infName').textContent = d.title;
  $('#infBody').innerHTML =
    '<p><b>' + realLesson(d) + '</b> · ' + ar((d.questions || []).length) + ' أسئلة على الدرس.</p>' +
    '<p><b>فايدتها:</b> بتذاكرها وتجاوب أسئلتها. لما تختمها بتاخد كارت مكافأة وطاقة +١، والوثيقة بتتحسب في فتح مدن العصر. ' +
      (done ? 'الوثيقة دي مختمة عندك ✓' : 'لسه ما اتختمتش.') + '</p>' +
    '<p><b>جاية منين:</b> ' + (bk ? ('«' + bk.name + '»') : 'المنهج') + ' · ' + (d.subject || '') +
      (d.origin === 'city' ? ' · وثيقة مدينة' : '') + '.</p>' +
    '<p><b>تمنها:</b> ' + (docPrice(d) ? (ar(docPrice(d)) + ' ذهب لوحدها') : 'ببلاش') + '.</p>' +
    (bk && bookDocs(bk).length > 1
      ? '<p><b>لو خدت الكتاب كله:</b> ' + ar(bookPriceNow(bk)) + ' ذهب بدل ' + ar(bookSum(bk)) +
        ' — خصم ١٥٪، وبتدفع فرق اللي فاضل بس لو معاك جزء من الكتاب.</p>'
      : '');
  infoAction(d);
  show('#infoSheet');
}

function infoAction(d){
  var sh = document.getElementById('infoSheet'); if(!sh) return;
  var oldBtn = document.getElementById('infAct'); if(oldBtn) oldBtn.parentNode.removeChild(oldBtn);
  var oldNote = document.getElementById('infActNote'); if(oldNote) oldNote.parentNode.removeChild(oldNote);
  var owned = !!S.owned[d.id], stamped = !!S.stamped[d.id];
  var p = docPrice(d);
  var btn = document.createElement('button');
  btn.id = 'infAct'; btn.type = 'button'; btn.className = 'btn block'; btn.style.marginTop = '9px';
  if(owned){
    btn.textContent = stamped ? 'الوثيقة مختمة ✓' : 'افتح الوثيقة';
    btn.disabled = stamped;
    btn.onclick = function(){ if(!stamped){ hide('#infoSheet'); openDocument(d); } };
  } else {
    btn.textContent = p ? ('اشتري · ' + ar(p) + ' ذهب') : 'خدها';
    btn.disabled = p > S.res.gold;
    btn.onclick = function(){
      if(btn.disabled) return;
      takeDoc(d.id);
      if(S.owned[d.id]){ hide('#infoSheet'); openDocument(d); }
    };
  }
  var close = document.getElementById('infClose');
  if(close && close.parentNode) close.parentNode.insertBefore(btn, close);
  if(btn.disabled && !owned){
    var note = document.createElement('div'); note.id = 'infActNote'; note.className = 'whynot';
    note.textContent = 'محتاج ' + ar(p) + ' ذهب ومعاك ' + ar(S.res.gold);
    if(btn.parentNode) btn.parentNode.insertBefore(note, btn.nextSibling);
  }
}
$('#infClose').onclick = () => hide('#infoSheet');
$('#infoSheet').onclick = e => { if(e.target && e.target.id === 'infoSheet') hide('#infoSheet'); };

$('#lvClose').onclick = () => hide('#lvSheet');
$('#lvSheet').onclick = e => { if(e.target && e.target.id === 'lvSheet') hide('#lvSheet'); };

const HELP = {};
HELP.sys = `
<h4>الطاقة (محاولاتك)</h4>
<p>الطاقة للحركة بس. الحد الأقصى ١٠، وبتزيد ١ كل ٣ دقايق لوحدها حتى وانت مش فاتح اللعبة.</p>
<ul>
<li>السفر من مدينة لمدينة: ٢ طاقة.</li>
<li>الأسئلة والمذاكرة: من غير طاقة خالص — مفيش حجب للتعلم.</li>
</ul>
<h4>التركيز</h4>
<p>التركيز نسبة مئوية من ٠٪ لـ ١٠٠٪، وبيرجع ١٪ كل ٣ دقايق لوحده.</p>
<ul>
<li>إجابة غلط في الأسئلة: −٥٪ تركيز.</li>
<li>السفر من مدينة لمدينة: −٥٪ تركيز.</li>
<li>فتح وثيقة: مجاني.</li>
</ul>
<p>التركيز مش بوابة تعلّم: لو وصل ٠٪ بتكمل عادي، وبيرجع لوحده.</p>
<h4>الذهب</h4>
<p>بيجيلك من ختم الوثائق، وبيع الموارد في السوق، والمزاد، وكروت الاقتصاد. وبتصرف في شراء الوثائق والكتب والموارد.</p>
<h4>الموارد</h4>
<p>خشب وطوب وحديد وطعام وميه وفدان وسكان. بتشتريها وتبيعها من السوق، وأسعارها بتتغير كل ٨ دقايق، فاستنى السعر ينزل قبل ما تشتري.</p>
<h4>الحفظ</h4>
<p>كل حاجة بتتحفظ لوحدها في المتصفح. من ⋮ تقدر تصدّر بياناتك أو تصفّر اللعبة.</p>`;
HELP.parts = `
<h4>الخريطة الزمنية (التحدي)</h4>
<p>٤ عصور على خط واحد. عصرين مفتوحين دلوقتي: العصر الذهبي للعلماء، وعصر الأندلس والقيروان. والباقي مكتوب عليه «قريب». كل عصر فيه مدنه، وكل مدينة بتتفتح بوثائق العصر. وفي كل عصر حاجة مجهولة مقفولة، الختم هو المفتاح: تختم كل وثائق العصر فتتفتح.</p>
<h4>المدينة</h4>
<p>بتوسّع أرضك بكروت الفدان، وبتبني على الأرض اللي بتفتحها.</p>
<h4>المنهج</h4>
<p>٩ مواد، وكل مادة فيها كتب، وكل كتاب فيه وثائق. تختار المادة ← الكتاب ← الوثيقة.</p>
<h4>المذاكرة</h4>
<p>الوثيقة فيها أسئلة. كل إجابة صح بتقرّبك من الختم، والغلط بياخد طاقة. لما تخلص الأسئلة صح بتاخد الختم وكارت مكافأة.</p>
<h4>الحقيبة</h4>
<p>٣ تابات: الكروت اللي معاك، الوثائق المستنية الفتح، والمجموعة اللي فيها كل الكروت ومستوياتها.</p>
<h4>السوق</h4>
<p>٣ أقسام: الموارد (أسعار متغيرة كل ٨ دقايق)، الكتب (الكتاب كله بسعر أقل ووثائقه تروح الحقيبة)، والمزاد (جولة ١٢ دقيقة و٣ عناصر).</p>
<h4>الكروت</h4>
<p>٤ درجات ندرة: عادي، نادر، ملحمي، أسطوري. وكل كارت ليه ٥ مستويات، ووش وضهر، وهولو بيتحرك مع إيدك. الندرة لونها ثابت، والمستوى بيزوّد الإطار والتوهج والهولو والأرقام.</p>
<h4>تحدي الأصدقاء وتحدي الوحوش</h4>
<p>التابين موجودين بس القواعد لسه بتتحدد — مش هتلاقي جواهم لعب لسه.</p>`;
HELP.how = `
<h4>١) ابدأ من الخريطة</h4>
<p>افتح «تحدي» ← الخريطة الزمنية. هتلاقي العصر الذهبي مفتوح ومدنه على الخط.</p>
<h4>٢) اختار مدينة</h4>
<p>دوس على مدينة، وشوف الوثائق المطلوبة وطاقتها. أول مدينة مفتوحة من الأول.</p>
<h4>٣) اشتري وثيقة</h4>
<p>الوثائق من المنهج. عندك وثيقة مجانية في الأول، والباقي بيتشترى بالذهب.</p>
<h4>٤) افتحها وذاكر</h4>
<p>افتح الوثيقة، اقرا الدرس، وبعدها ابدأ الأسئلة. كل محاولة ١ طاقة.</p>
<h4>٥) اختم الوثيقة</h4>
<p>لما تجاوب صح وتخلص، الختم ينزل والوثيقة بقت مختمة، وكارت مكافأة بينزل في الحقيبة (أو ٥ ذهب لو الكارت خلص مستوياته).</p>
<h4>٦) الكارت يرفع مستواه</h4>
<p>كل ختم جديد لوثيقة من نفس المادة بيرفع مستوى كارت المادة لحد Lv٥، والأرقام بتزيد مع كل مستوى.</p>
<h4>٧) استخدم الكارت</h4>
<p>من الحقيبة ← الكروت ← «استخدم». الفدان بيوسّع أرضك، والموارد بتنزل المخزن، والذهب بيزيد.</p>
<h4>٨) كمّل العصر</h4>
<p>ختم كل وثائق العصر بيفتح الحاجة المجهولة اللي في العصر. وبعدها السوق والمزاد والمجموعة في إيدك.</p>`;
let helpTab = 'sys';
function renderHelp(){
  const box = $('#helpBody'); if(!box) return;
  box.innerHTML = HELP[helpTab] || '';
  document.querySelectorAll('#helpTabs .tab').forEach(t => t.classList.toggle('on', t.dataset.hp === helpTab));
}
$('#helpTabs').addEventListener('click', e => {
  const t = e.target.closest ? e.target.closest('.tab') : null;
  if(!t || !t.dataset.hp) return;
  helpTab = t.dataset.hp; renderHelp();
});
function helpOpen(){ renderHelp(); show('#helpSheet'); }
$('#helpClose').onclick = () => hide('#helpSheet');
$('#helpSheet').onclick = e => { if(e.target && e.target.id === 'helpSheet') hide('#helpSheet'); };
$('#menuHelp').onclick = () => { hide('#menuSheet'); helpOpen(); };
if(document.getElementById('bigCard')) bindHolo(document.getElementById('bigCard'));
document.getElementById('wdNo').onclick = closeWithdraw;
document.getElementById('wdYes').onclick = function(){ closeWithdraw(); aucWithdraw(); };
document.getElementById('wdSheet').onclick = function(e){ if(e.target && e.target.id === 'wdSheet') closeWithdraw(); };
function aucBid(lot, inc){
  if(aucWithdrawn()){ toast('انت انسحبت من الجولة دي — استنى الجولة الجديدة', 'bad'); return; }
  const rival = aucRival(lot);
  const mine = aucMine(lot);
  const target = Math.max(rival + inc, mine + 1);
  const extra = target - mine;
  if(S.res.gold < extra){ toast('الذهب مش كفاية — محتاج ' + ar(extra) + ' زيادة', 'bad'); return; }
  S.res.gold -= extra;
  S.auction.bids[lot.key] = target;
  save(); renderTop(); renderMarket();
  toast('مزايدتك بقت ' + ar(target) + ' ذهب', 'good');
}
function grantLot(lot){
  const it = lot.item;
  if(it.kind === 'book'){
    const bk = CUR_BOOKS.find(b => b.id === it.bookId);
    if(bk) bookDocs(bk).forEach(d => { S.owned[d.id] = true; });
  } else if(it.kind === 'res'){
    S.res[it.resId] = (S.res[it.resId] || 0) + (it.amount || 1);
  }
  save(); renderTop(); renderTasks();
}
function settleAuction(){
  const r = aucRound();
  if(S.auction.round === r) return;
  const bids = S.auction.bids || {};
  const oldRound = S.auction.round;
  const keys = Object.keys(bids);
  if(keys.length){
    const lots = {};
    if(oldRound >= 0) aucLotsFor(oldRound).forEach(l => { lots[l.key] = l; });
    keys.forEach(k => {
      const lot = lots[k], amount = bids[k];
      if(!lot){ S.res.gold += amount; return; }
      if(amount >= lot.ceiling){ grantLot(lot); toast('كسبت «' + lot.item.name + '» في المزاد', 'good'); }
      else { S.res.gold += amount; toast('المزاد خلص — حد زايد عليك · رجعلك ' + ar(amount) + ' ذهب', 'bad'); }
    });
  }
  S.auction.bids = {};
  S.auction.round = r;
  save(); renderTop();
}
function renderAuction(){
  const box = $('#mktScroll'); if(!box) return;
  const keep = box.scrollTop;
  box.innerHTML = '';
  $('#mktGold').innerHTML = 'ذهب <b style="color:#f6dfa4">' + ar(S.res.gold) + '</b>';
  const head = document.createElement('div'); head.className = 'auchead';
  const hold = aucHold(), out = aucWithdrawn();
  head.innerHTML = '<div class="ahcol"><b>الجولة الحالية</b><span class="ahsub' + (hold ? ' held' : '') + '" id="aucHold">' +
    (out ? 'انسحبت من الجولة دي' : (hold ? 'محجوز من ذهبك ' + ar(hold) + ' ذهب' : 'مفيش حجز لسه')) +
    '</span></div><span id="aucLeft">تخلص بعد ' + fmtDur(aucLeft()) + '</span>';
  box.appendChild(head);
  const grid = document.createElement('div'); grid.className = 'bgrid';
  aucLots().forEach(lot => {
    const rival = aucRival(lot);
    const mine = aucMine(lot);
    const top = mine > rival;
    const rar = rarityOfLot(lot);
    const cell = document.createElement('div'); cell.className = 'aucell';
    if(lot.item.kind === 'book'){
      const bk = CUR_BOOKS.find(b => b.id === lot.item.bookId);
      const allOwned = bk ? bookDocs(bk).every(d => S.owned[d.id]) : false;
      const t = bk ? (CUR_TABS.find(x => x.id === bk.tab) || { id: bk.tab, name: '' }) : { id: '', name: '' };
      if(bk){
        cell.appendChild(bookObj(bk, t, { noOpen: true, rarity: rar, owned: allOwned,
          chipText: allOwned ? 'معاك ✓' : (ar(rival) + ' ذهب') }));
      } else {
        cell.appendChild(crateObj({ name: lot.item.name, sub: lot.item.sub || '', icon: lot.item.icon || 'books' },
          { rarity: rar, chipText: ar(rival) + ' ذهب' }));
      }
    } else {
      cell.appendChild(crateObj(lot.item, { rarity: rar, chipText: ar(rival) + ' ذهب' }));
    }
    const st = document.createElement('div');
    st.className = 'aucst' + (out ? ' off' : (top ? ' top' : ''));
    st.textContent = out ? 'انسحبت من الجولة' : (top ? 'أنت الأعلى ✓' : 'مزايد أعلى');
    cell.appendChild(st);
    const bar = document.createElement('div'); bar.className = 'ygobtns';
    [2, 5].forEach(inc => {
      const bb = document.createElement('button'); bb.className = 'ygobtn buy';
      const cost = Math.max(rival + inc, mine + 1) - mine;
      bb.innerHTML = (S.res.gold < cost && !out) ? ('+' + ar(inc) + '<small>محتاج ' + ar(cost - S.res.gold) + ' أكتر</small>') : ('+' + ar(inc) + '<small>' + ar(cost) + ' ذهب</small>');
      bb.disabled = out || S.res.gold < cost;
      bb.onclick = () => aucBid(lot, inc);
      bar.appendChild(bb);
    });
    cell.appendChild(bar);
    grid.appendChild(cell);
  });
  box.appendChild(grid);
  const wd = document.createElement('button');
  wd.className = 'ygobtn wd'; wd.id = 'aucWd';
  wd.textContent = out ? 'انسحبت من الجولة' : 'انسحاب من الجولة';
  wd.disabled = out;
  wd.onclick = openWithdraw;
  box.appendChild(wd);
  const note = document.createElement('div'); note.className = 'empty';
  note.textContent = 'قواعد المزاد: الجولة ١٢ دقيقة و٣ عناصر. المزايد اللي عليك بيرفع كل ٤٥ ثانية لحد سقف مستخبي. أنت بتزايد +٢ أو +٥ فوق مزايدته، والرقم الصغير على الزرار بيقولك هتدفع كام دلوقتي. مزايدتك محجوزة من ذهبك، ولو خسرت يرجعلك المحجوز كله. الفايز: الكتاب وثائقه تروح الحقيبة، والحمولة تروح المخزن.';
  box.appendChild(note);
  box.scrollTop = keep;
  if(AUC_TIMER) clearInterval(AUC_TIMER);
  AUC_TIMER = setInterval(() => {
    if(activeScreen !== 'market' || mkTab !== 'auction'){ clearInterval(AUC_TIMER); AUC_TIMER = null; return; }
    if(aucRound() !== S.auction.round){ renderMarket(); return; }
    const el = document.getElementById('aucLeft');
    if(el) el.textContent = 'تخلص بعد ' + fmtDur(aucLeft());
  }, 1000);
}

function renderResMarket(){
  const box = $('#mktScroll');
  if(!box) return;
  box.innerHTML = '';
  $('#mktGold').innerHTML = 'ذهب <b style="color:#f6dfa4">' + ar(S.res.gold) + '</b>';
  MKT.items.forEach(it => {
    const row = document.createElement('div');
    row.className = 'mrow' + (it.currency ? ' cur' : '');
    const head = document.createElement('div'); head.className = 'mh';
    const mi = document.createElement('div'); mi.className = 'mi'; mi.appendChild(iconCanvas(it.icon, 20));
    const nm = document.createElement('div'); nm.className = 'mn'; nm.textContent = it.name;
    const have = document.createElement('div'); have.className = 'mhave'; have.textContent = 'معاك ' + ar(S.res[it.id] || 0);
    head.appendChild(mi); head.appendChild(nm); head.appendChild(have);
    row.appendChild(head);
    if(it.currency){
      const p = document.createElement('div'); p.className = 'mp';
      p.innerHTML = '<span class="cur">العملة — بتشتري بيها وبتتباعش</span>';
      row.appendChild(p);
      const b = document.createElement('div'); b.className = 'mnote'; b.textContent = 'ده اللي بتدفع بيه';
      row.appendChild(b);
    } else {
      const pr = livePrice(it);
      const arrow = pr.dir > 0 ? ' <em class="up">▲</em>' : (pr.dir < 0 ? ' <em class="dn">▼</em>' : '');
      const p = document.createElement('div'); p.className = 'mp';
      p.innerHTML = '<span class="b">شراء ' + ar(pr.buy) + ' ذهب' + arrow + '</span><span class="sep">·</span><span class="s">بيع ' + ar(pr.sell) + ' ذهب</span>';
      row.appendChild(p);
      const bar = document.createElement('div'); bar.className = 'mb';
      const buy = document.createElement('button');
      buy.className = 'mbtn buy';
      buy.textContent = S.res.gold < pr.buy ? ('محتاج ' + ar(pr.buy - S.res.gold) + ' ذهب') : ('اشتري · ' + ar(pr.buy));
      buy.disabled = S.res.gold < pr.buy;
      buy.onclick = () => buyRes(it.id);
      const sell = document.createElement('button');
      sell.className = 'mbtn sell';
      sell.textContent = (S.res[it.id] || 0) <= 0 ? 'مفيش عندك' : ('بيع · ' + ar(pr.sell));
      sell.disabled = (S.res[it.id] || 0) <= 0;
      sell.onclick = () => sellRes(it.id);
      bar.appendChild(buy); bar.appendChild(sell);
      row.appendChild(bar);
    }
    box.appendChild(row);
  });
}

const CUR_TABS = (CONTENT.curriculum && CONTENT.curriculum.tabs) || [];
const CUR_BOOKS = (CONTENT.curriculum && CONTENT.curriculum.books) || [];
const docsOfTab = cat => curriculumDocs().filter(d => d.cat === cat);
let curTab = CUR_TABS.length ? CUR_TABS[0].id : 'ar';
let curBook = null;   // الكتاب المفتوح دلوقتي — null يعني إحنا على قايمة كتب المادة
const curTabInfo = () => CUR_TABS.find(t => t.id === curTab) || CUR_TABS[0] || { name: '', sub: '', icon: 'book' };
const bookDocs = bk => ((bk && bk.docs) || []).map(id => DOCBY[id]).filter(Boolean);
/* ===== سعر واحد لكل حاجة =====
   الوثيقة: d.price زي ما هو.
   الكتاب: مجموع أسعار الوثائق اللي لسه مش معاك، عليه خصم ١٥٪.
   bookPriceNow هي المصدر الوحيد اللي أي شاشة أو زرار بيقرأ منه. */
const docPrice = d => (d && d.price) || 0;
const BOOK_DISCOUNT = 0.15;
const bookSum = bk => bookDocs(bk).filter(d => !S.owned[d.id]).reduce((s, d) => s + docPrice(d), 0);
function bookPriceNow(bk){
  const sum = bookSum(bk);
  return sum > 0 ? Math.max(1, Math.round(sum * (1 - BOOK_DISCOUNT))) : 0;
}
const wdocs = n => (n === 2 ? 'وثيقتين' : (n >= 3 && n <= 10 ? 'وثائق' : 'وثيقة'));
function booksOfTab(cat){
  const list = CUR_BOOKS.filter(b => b.tab === cat);
  const seen = {};
  list.forEach(b => (b.docs || []).forEach(id => { seen[id] = true; }));
  const loose = docsOfTab(cat).filter(d => !seen[d.id]);
  if(loose.length) list.push({ id: '__loose-' + cat, tab: cat, name: 'وثائق لسه من غير كتاب', sub: 'هتتوزّع على الكتب', docs: loose.map(d => d.id) });
  return list;
}

const PIX = {
  k:'#2a1d12', w:'#6b4a26', W:'#8a6234', r:'#b0432f', b:'#2f5f9e', g:'#4e7d33',
  y:'#c9a227', e:'#e8dcc0', i:'#1b2a33', s:'#7a8a99', d:'#4a2f16'
};
const ART = {
  inkwell: ['..yyyyyy..','.yyyyyyyy.','.yiiiiiiy.','.yiiiiiiy.','.yiiiiiiy.','..yiiiiy..','...yyyy...'],
  quill:   ['.....ee.','....ede.','...ede..','..ede...','.ede....','ede.....','dd......','s.......'],
  scroll:  ['WWWWWWWWWWWWWW','WeeeeeeeeeeeeW','WeiiiiiiiiiieW','WeeeeeeeeeeeeW','WeiiiiiiiieeeW','WeeeeeeeeeeeeW','WeiiiiiiiiiieW','WeeeeeeeeeeeeW','WWWWWWWWWWWWWW']
};
function pixCanvas(rows, pal, scale){
  const h = rows.length, w = Math.max.apply(null, rows.map(r => r.length));
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const g = cv.getContext('2d');
  rows.forEach((row, y) => {
    for(let x = 0; x < row.length; x++){
      const ch = row[x];
      if(ch === '.' || !pal[ch]) continue;
      g.fillStyle = pal[ch]; g.fillRect(x, y, 1, 1);
    }
  });
  cv.style.width = (w*scale) + 'px'; cv.style.height = (h*scale) + 'px';
  return cv;
}
function shelfCanvas(scale){
  const W = 26, H = 18;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  g.fillStyle = '#8a6234'; g.fillRect(0,0,W,2); g.fillRect(0,8,W,2); g.fillRect(0,16,W,2);
  g.fillStyle = '#6b4a26'; g.fillRect(0,0,2,H); g.fillRect(W-2,0,2,H);
  g.fillStyle = '#4a3320'; g.fillRect(2,2,W-4,1); g.fillRect(2,10,W-4,1);
  const shelf1 = [[3,2,5,'#b0432f'],[5,2,6,'#2f5f9e'],[7,3,4,'#4e7d33'],[10,2,6,'#c9a227'],[12,2,5,'#8a5a2a'],[15,3,4,'#2f5f9e'],[18,2,6,'#b0432f']];
  shelf1.forEach(b => { g.fillStyle = b[3]; g.fillRect(b[0], 8-b[2], b[1], b[2]); });
  const shelf2 = [[3,2,5,'#4e7d33'],[5,2,6,'#b0432f'],[7,2,4,'#c9a227'],[9,3,5,'#2f5f9e']];
  shelf2.forEach(b => { g.fillStyle = b[3]; g.fillRect(b[0], 16-b[2], b[1], b[2]); });
  g.fillStyle = '#b0432f'; g.fillRect(14,13,8,2);
  g.fillStyle = '#2f5f9e'; g.fillRect(15,15,7,1);
  g.fillStyle = '#c9a227'; g.fillRect(20,11,2,5);
  g.fillStyle = '#4e7d33'; g.fillRect(22,10,2,6);
  cv.style.width = (W*scale) + 'px'; cv.style.height = (H*scale) + 'px';
  return cv;
}
function decorBand(){
  const d = document.createElement('div');
  d.className = 'decor';
  d.setAttribute('aria-hidden', 'true');
  d.appendChild(pixCanvas(ART.inkwell, PIX, 3));
  d.appendChild(pixCanvas(ART.quill, PIX, 3));
  d.appendChild(shelfCanvas(4));
  d.appendChild(pixCanvas(ART.scroll, PIX, 3));
  return d;
}

function takeDoc(id){
  const d = DOCBY[id];
  if(!d || S.owned[id]) return;
  const price = docPrice(d);
  if(price > 0 && S.res.gold < price){ toast('الذهب مش كفاية — محتاج ' + ar(price), 'bad'); return; }
  if(price > 0) S.res.gold -= price;
  S.owned[id] = true;
  save(); renderTop(); renderCurriculum(); renderTasks();
  toast(price > 0 ? 'اشتريت «' + d.title + '» · −' + ar(price) + ' ذهب — في الحقيبة' : 'الوثيقة بقت في الحقيبة — افتحها من هناك', 'good');
}

function renderCurriculum(resetScroll){
  const box = $('#currScroll');
  if(!box) return;
  const keep = resetScroll ? 0 : box.scrollTop;
  box.innerHTML = '';
  const cg = $('#currGold'); if(cg) cg.innerHTML = 'ذهب <b style="color:#f6dfa4">' + ar(S.res.gold) + '</b>';

  if(!CUR_TABS.some(t => t.id === curTab)){ curTab = CUR_TABS.length ? CUR_TABS[0].id : 'ar'; curBook = null; }
  if(curBook && curBook.tab !== curTab) curBook = null;

  const info = curTabInfo();
  const title = $('#currTitle'), sub = $('#currSub');
  if(title) title.textContent = curBook ? curBook.name : 'المنهج والأسئلة';
  if(sub){
    const all = curriculumDocs();
    sub.textContent = curBook
      ? 'كتاب في مادة ' + info.name
      : 'شاشة المعلم · معاك ' + ar(all.filter(d => S.owned[d.id]).length) + ' من ' + ar(all.length) + ' وثيقة في المنهج';
  }

  renderCurTabs();
  if(curBook) renderBookView(box, info); else renderTabBooks(box, info);
  box.scrollTop = keep;
}

function renderCurTabs(){
  const strip = $('#currTabs');
  if(!strip) return;
  strip.innerHTML = '';
  CUR_TABS.forEach(t => {
    const list = docsOfTab(t.id);
    const own = list.filter(d => S.owned[d.id]).length;
    const b = document.createElement('button');
    b.className = 'mtab' + (t.id === curTab ? ' on' : '') + (list.length && own === list.length ? ' done' : '');
    b.dataset.tab = t.id;
    const nm = document.createElement('span'); nm.textContent = t.name;
    const n = document.createElement('span'); n.className = 'n';
    const doneN = list.filter(d => S.stamped[d.id]).length;
    n.innerHTML = '<i style="width:' + (list.length ? Math.round(doneN * 100 / list.length) : 0) + '%"></i>';
    b.title = t.name + ': مختمة ' + ar(doneN) + ' من ' + ar(list.length) + ' وثيقة';
    b.appendChild(nm); b.appendChild(n);
    b.onclick = () => {
      if(curTab === t.id && !curBook) return;
      curTab = t.id; curBook = null; renderCurriculum(true);
    };
    strip.appendChild(b);
  });
  const onTab = strip.querySelector('.mtab.on');
  if(onTab && onTab.scrollIntoView){ try{ onTab.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }catch(e){} }
}

function renderTabBooks(box, info){
  const docs = docsOfTab(curTab);
  const books = booksOfTab(curTab);
  const ownedN = docs.filter(d => S.owned[d.id]).length;
  const stampN = docs.filter(d => S.stamped[d.id]).length;

  box.appendChild(planPanel(docs, info.name));

  const hero = document.createElement('div');
  hero.className = 'curhero';
  hero.innerHTML =
    '<div class="h"><b>' + info.name + '</b><span>' + (info.sub || '') + '</span></div>' +
    '<div class="hline"><b>' + ar(docs.length) + '</b> ' + wdocs(docs.length) + ' في <b>' + ar(books.length) + '</b> كتب · معاك <b>' + ar(ownedN) + '</b> · مختمة <b>' + ar(stampN) + '</b></div>' +
    '<div class="bar"><i style="width:' + (docs.length ? Math.round(ownedN * 100 / docs.length) : 0) + '%"></i></div>' +
    '<div class="hnote">افتح الكتاب تعرف وثائقه وسعرها قبل الشراء. سعر الكتاب كله أقل ١٥٪ من مجموع وثائقه.</div>';
  box.appendChild(hero);

  const pendTab = docs.filter(d => S.owned[d.id] && !S.stamped[d.id] && !S.entered[d.id]);
  if(pendTab.length){
    const hint = document.createElement('button'); hint.className = 'baghint';
    hint.innerHTML = 'عندك <b>' + ar(pendTab.length) + '</b> ' + wdocs(pendTab.length) + ' في الحقيبة مستنية الفتح — افتحها من هناك';
    hint.onclick = () => { bagTab = 'docs'; showScreen('bag'); renderBagTab(); };
    box.appendChild(hint);
  }

  if(!docs.length){
    const em = document.createElement('div');
    em.className = 'empty';
    em.textContent = 'التبويب ده لسه فاضي — الوثائق بتتجمّع.';
    box.appendChild(em);
    box.appendChild(decorBand());
    return;
  }

  const grid = document.createElement('div');
  grid.className = 'bgrid';
  books.forEach(bk => grid.appendChild(bookObj(bk, info)));
  box.appendChild(grid);
  box.appendChild(afterBooksPanel(curTab));
  box.appendChild(decorBand());
  requestAnimationFrame(() => { fitLines(box); fitSpine(box); });
}


/* ================== شاشة المذاكرة: خطة + كتاب ================== */
function docCountShort(n){
  if(n === 1) return 'وثيقة واحدة';
  if(n === 2) return 'وثيقتين';
  return ar(n) + ' ' + (n >= 3 && n <= 10 ? 'وثائق' : 'وثيقة');
}
function docCountHTML(n){
  if(n === 1) return '<b>وثيقة واحدة</b>';
  if(n === 2) return '<b>وثيقتين</b>';
  return '<b>' + ar(n) + '</b> ' + (n >= 3 && n <= 10 ? 'وثائق' : 'وثيقة');
}
function realLesson(d){
  const l = (d && d.lesson) || '';
  if(!l || l.indexOf('مؤقت') >= 0 || l.indexOf('استبدال') >= 0) return 'درس في مادة ' + ((d && d.subject) || 'المنهج');
  return l.trim();
}
function descOfDoc(d){
  const b = ((d && d.body && d.body[0]) || '').trim();
  if(b && b.length >= 12) return b;
  return realLesson(d);
}
function studyOrder(docs){
  const own = docs.filter(d => S.owned[d.id] && !S.stamped[d.id]);
  const buy = docs.filter(d => !S.owned[d.id]).sort((a, b) => docPrice(a) - docPrice(b));
  return own.concat(buy);
}
function planPanel(docs, scopeName){
  const el = document.createElement('div'); el.className = 'plan';
  const done = docs.filter(d => S.stamped[d.id]).length;
  const order = studyOrder(docs);
  const now = order[0] || null, nxt = order[1] || null;

  const head = document.createElement('div'); head.className = 'ph';
  head.innerHTML = '<b>خطة المذاكرة</b><span>' + (scopeName || 'المادة') + ' · خلصت ' + ar(done) + ' من ' + ar(docs.length) + '</span>';
  el.appendChild(head);

  const r1 = document.createElement('div'); r1.className = 'prow now';
  const l1 = document.createElement('span'); l1.className = 'plbl'; l1.textContent = 'ذاكر دلوقتي';
  const t1 = document.createElement('b'); t1.className = 'ptit fit1';
  r1.appendChild(l1); r1.appendChild(t1);
  if(now){
    t1.textContent = now.title;
    if(S.owned[now.id]){
      const b = document.createElement('button'); b.className = 'pgo'; b.type = 'button'; b.textContent = 'افتح';
      b.onclick = () => openDocument(now);
      r1.appendChild(b);
    } else {
      const p = docPrice(now);
      const b = document.createElement('button'); b.className = 'pgo'; b.type = 'button';
      b.textContent = p ? ('اشتري · ' + ar(p)) : 'خدها';
      b.disabled = p > S.res.gold;
      if(b.disabled){ b.textContent = 'محتاج ' + ar(p - S.res.gold) + ' ذهب'; }
      b.onclick = () => takeDoc(now.id);
      r1.appendChild(b);
    }
  } else {
    t1.textContent = docs.length ? ('خلصت كل وثائق ' + (scopeName || 'المادة') + ' ✓') : 'مفيش وثائق هنا';
  }
  el.appendChild(r1);

  const r2 = document.createElement('div'); r2.className = 'prow done';
  const l2 = document.createElement('span'); l2.className = 'plbl'; l2.textContent = 'خلصت';
  const t2 = document.createElement('b'); t2.className = 'ptit num'; t2.textContent = ar(done) + ' من ' + ar(docs.length);
  const bar = document.createElement('span'); bar.className = 'pbar';
  const fill = document.createElement('i'); fill.style.width = (docs.length ? Math.round(done * 100 / docs.length) : 0) + '%';
  bar.appendChild(fill);
  r2.appendChild(l2); r2.appendChild(t2); r2.appendChild(bar);
  el.appendChild(r2);

  const r3 = document.createElement('div'); r3.className = 'prow next';
  const l3 = document.createElement('span'); l3.className = 'plbl'; l3.textContent = 'بعده';
  const t3 = document.createElement('b'); t3.className = 'ptit fit1';
  const m3 = document.createElement('span'); m3.className = 'pmeta';
  r3.appendChild(l3); r3.appendChild(t3); r3.appendChild(m3);
  if(nxt){
    t3.textContent = nxt.title;
    m3.textContent = S.owned[nxt.id] ? 'في الحقيبة' : (docPrice(nxt) ? ar(docPrice(nxt)) + ' ذهب' : 'ببلاش');
  } else {
    t3.textContent = 'مفيش حاجة بعد كده';
  }
  el.appendChild(r3);
  return el;
}
function fitSpine(root){
  (root || document).querySelectorAll('.bspine span').forEach(el => {
    if(!el.clientHeight) return;
    el.style.fontSize = '';
    let s = parseFloat(getComputedStyle(el).fontSize) || 7;
    let guard = 0;
    while(el.scrollHeight > el.clientHeight + 1 && s > 5.2 && guard++ < 40){ s -= 0.2; el.style.fontSize = s.toFixed(1) + 'px'; }
  });
}
function fitLines(root){
  const box = root || document;
  box.querySelectorAll('.fit2').forEach(el => {
    if(!el.clientHeight) return;
    el.style.fontSize = '';
    let s = parseFloat(getComputedStyle(el).fontSize) || 7.2;
    let guard = 0;
    while(el.scrollHeight > el.clientHeight + 1 && s > 6.2 && guard++ < 60){ s -= 0.15; el.style.fontSize = s.toFixed(1) + 'px'; }
    if(el.scrollHeight > el.clientHeight + 2 && el.dataset.short && el.textContent !== el.dataset.short){
      el.textContent = el.dataset.short; el.style.fontSize = '';
    }
  });
  box.querySelectorAll('.fit1').forEach(el => {
    if(!el.clientWidth) return;
    el.style.fontSize = ''; el.style.whiteSpace = 'nowrap';
    let s = parseFloat(getComputedStyle(el).fontSize) || 10;
    let guard = 0;
    while(el.scrollWidth > el.clientWidth + 1 && s > 6 && guard++ < 60){ s -= 0.2; el.style.fontSize = s.toFixed(1) + 'px'; }
    if(el.scrollWidth > el.clientWidth + 1){ el.style.whiteSpace = 'normal'; el.style.overflowWrap = 'anywhere'; }
  });
}
let __bookOpening = false;
function openBookWithFx(el, bk, after){
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!el || reduce){ if(after) after(); else { curBook = bk; renderCurriculum(true); } return; }
  if(__bookOpening) return;
  __bookOpening = true;

  const rect = el.getBoundingClientRect();

  const page = document.createElement('div');
  page.className = 'bopen-page';
  el.appendChild(page);

  const sheet = document.createElement('div');
  sheet.className = 'bopen-sheet';
  const rar = rarityOfBook(bk), docsN = bookDocs(bk).length;
  const inner = document.createElement('div'); inner.className = 'bs-in';
  const kick = document.createElement('div'); kick.className = 'bs-kick';
  kick.textContent = 'كتاب · ' + RARITY[rar].name;
  kick.style.color = RARITY_COLOR[rar] || '#7a5f2a';
  const ttl = document.createElement('div'); ttl.className = 'bs-ttl';
  ttl.textContent = bk.name;
  const bkDocs = bookDocs(bk);
  const ownedN = bkDocs.filter(d => S.owned[d.id]).length;
  const doneN = bkDocs.filter(d => S.stamped[d.id]).length;
  const meta = document.createElement('div'); meta.className = 'bs-meta';
  meta.textContent = 'فيه ' + ar(docsN) + ' ' + wdocs(docsN) + ' · معاك ' + ar(ownedN) + ' · مختومة ' + ar(doneN);
  const price = document.createElement('div'); price.className = 'bs-price';
  const prNow = bookPriceNow(bk);
  price.textContent = prNow ? ('تمنه ' + ar(prNow) + ' ذهب') : 'معاك ✓';
  inner.appendChild(kick); inner.appendChild(ttl); inner.appendChild(meta); inner.appendChild(price);
  if(bk.sub){ const desc = document.createElement('div'); desc.className = 'bs-desc'; desc.textContent = bk.sub; inner.appendChild(desc); }
  sheet.appendChild(inner);
  const insX = Math.round(rect.width * 0.10), insY = Math.round(rect.height * 0.06);
  sheet.style.left = rect.left + 'px';
  sheet.style.top = (rect.top + insY) + 'px';
  sheet.style.width = Math.max(40, rect.width - insX) + 'px';
  sheet.style.height = Math.max(60, rect.height - insY * 2) + 'px';
  document.body.appendChild(sheet);

  const vw = window.innerWidth, vh = window.innerHeight;
  const dx = Math.max(-72, Math.min(72, Math.round((vw / 2 - (rect.left + rect.width / 2)) * 0.6)));
  el.style.transform = 'translate(' + dx + 'px,-10px) scale(1.06)';
  el.classList.add('opening');
  const tw = Math.min(Math.round(vw * 0.66), Math.round(vh * 0.42), 360), th = Math.round(tw * 1.34);
  const tLeft = Math.round((vw - tw) / 2), tTop = Math.max(14, Math.round((vh - th) / 2) - 6);

  setTimeout(() => {
    sheet.style.left = tLeft + 'px';
    sheet.style.top = tTop + 'px';
    sheet.style.width = tw + 'px';
    sheet.style.height = th + 'px';
    sheet.classList.add('on');
  }, 230);

  setTimeout(() => {
    if(after) after(); else { curBook = bk; renderCurriculum(true); }
    sheet.classList.add('out');
    setTimeout(() => { sheet.remove(); __bookOpening = false; }, 100);
  }, 400);
}

function bookInfo(bk){
  const docs = bookDocs(bk), rar = rarityOfBook(bk);
  const owned = docs.filter(d => S.owned[d.id]).length, done = docs.filter(d => S.stamped[d.id]).length;
  $('#infKind').textContent = 'كتاب · ' + RARITY[rar].name;
  $('#infFrom').textContent = 'مادة ' + (curTabInfo().name || '');
  $('#infName').textContent = bk.name;
  $('#infBody').innerHTML =
    (bk.sub ? '<p>' + bk.sub + '</p>' : '') +
    '<p><b>فيه:</b> ' + ar(docs.length) + ' ' + wdocs(docs.length) + ' · معاك ' + ar(owned) + ' · مختمة ' + ar(done) + '.</p>' +
    '<p><b>ندرته:</b> ' + RARITY[rar].name + ' — الكتاب بياخد ندرة أعلى وثيقة جواه.</p>' +
    '<p><b>تمنه:</b> ' + (bookPriceNow(bk)
      ? (ar(bookPriceNow(bk)) + ' ذهب للكتاب كله بدل ' + ar(bookSum(bk)) + ' — خصم ١٥٪، وبتدفع فرق اللي فاضل بس لو معاك جزء.')
      : 'معاك ✓') + '</p>';
  show('#infoSheet');
}
function jumpToDoc(d){
  const bk = CUR_BOOKS.find(b => bookDocs(b).some(x => x.id === d.id));
  if(d.cat) curTab = d.cat;
  curBook = bk || null;
  renderCurriculum(true);
}
function afterBooksPanel(currentTab){
  const all = curriculumDocs();
  const doneIds = Object.keys(S.stamped);
  const wrap = document.createElement('div');
  wrap.className = 'afterwrap';

  const upNext = all.filter(d => !S.stamped[d.id] && !S.owned[d.id] && d.cat !== currentTab).slice(0, 4);
  const box1 = document.createElement('div'); box1.className = 'nextbox';
  const h1 = document.createElement('div'); h1.className = 'nh';
  h1.innerHTML = '<b>اللي بعده في المنهج</b><span>' + ar(all.filter(d => !S.stamped[d.id]).length) + ' وثيقة فاضلة</span>';
  box1.appendChild(h1);
  if(!upNext.length){
    const em = document.createElement('div'); em.className = 'nempty'; em.textContent = 'خلصت كل وثائق المنهج ✓';
    box1.appendChild(em);
  }
  upNext.forEach(d => {
    const row = document.createElement('button'); row.className = 'nrow'; row.type = 'button';
    const subj = d.subject || (CUR_TABS.find(t => t.id === d.cat) || {}).name || 'المنهج';
    row.innerHTML = '<b class="fit1">' + d.title + '</b>' +
      '<span>' + subj + ' · ' + (docPrice(d) ? ar(docPrice(d)) + ' ذهب' : 'ببلاش') + '</span>';
    row.onclick = () => jumpToDoc(d);
    box1.appendChild(row);
  });
  wrap.appendChild(box1);

  const last = doneIds.slice(-4).reverse().map(id => DOCBY[id]).filter(Boolean);
  const box2 = document.createElement('div'); box2.className = 'nextbox';
  const h2 = document.createElement('div'); h2.className = 'nh';
  h2.innerHTML = '<b>آخر اللي ختمته</b><span>' + ar(doneIds.length) + ' مختمة</span>';
  box2.appendChild(h2);
  if(!last.length){
    const em = document.createElement('div'); em.className = 'nempty'; em.textContent = 'لسه مختمتش وثيقة — ابدأ بواحدة من فوق.';
    box2.appendChild(em);
  }
  last.forEach(d => {
    const row = document.createElement('button'); row.className = 'nrow done'; row.type = 'button';
    const subj = d.subject || (CUR_TABS.find(t => t.id === d.cat) || {}).name || 'المنهج';
    row.innerHTML = '<b class="fit1">' + d.title + '</b><span>' + subj + ' ✓</span>';
    row.onclick = () => { docInfo(d); };
    box2.appendChild(row);
  });
  wrap.appendChild(box2);
  return wrap;
}

/* ================== غلاف الكتاب — الاتجاه أ ================== */
const SUBJ_MAT = { ar:'#2f6b4f', math:'#2b4a7a', din:'#6b3f7a', hist:'#7a3f2b', geo:'#1f6b6b',
                   sci:'#3f6b2b', tech:'#2b5f7a', fun:'#7a2b4a', fiqh:'#4a4a7a' };
function matColor(tab){ return SUBJ_MAT[tab] || '#4a4a7a'; }

const GOLD = '#f3d98b';
function sv(inner, op){
  return '<svg viewBox="0 0 120 120" fill="none" stroke="' + GOLD + '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"' + (op ? ' opacity="' + op + '"' : '') + '>' + inner + '</svg>';
}
const COVER_ART = {
  /* عربي: قلم ومحبرة وورق مخطوط */
  ar: sv(
    '<g opacity=".42" transform="rotate(-8 44 56)"><path d="M20 26h50v62H20z"/><path d="M28 40h34M28 52h34M28 64h26M28 76h18"/></g>' +
    '<g opacity=".68" transform="rotate(7 80 60)"><path d="M62 32h36v56H62z"/><path d="M70 46h20M70 58h20M70 70h14"/></g>' +
    '<g><path d="M16 90h28v9a9 9 0 01-9 9H25a9 9 0 01-9-9z"/><path d="M20 90v-5h20v5"/><ellipse cx="30" cy="85" rx="10" ry="3.2"/>' +
    '<path d="M24 78c0-3 3-4 6-3"/></g>' +
    '<g><path d="M68 100c5-15 17-33 30-46-2 18-8 35-19 45-4 3-8 3-11 1z"/><path d="M68 100l7-4"/><path d="M92 62l6-8" opacity=".6"/></g>' +
    '<circle cx="54" cy="20" r="1.8" opacity=".55"/>'),
  /* رياضيات: أشكال متراكبة وأدوات قياس */
  math: sv(
    '<g opacity=".38"><circle cx="44" cy="42" r="24"/></g>' +
    '<g opacity=".55"><rect x="58" y="30" width="34" height="34" transform="rotate(14 75 47)"/></g>' +
    '<g opacity=".9"><path d="M28 86l24-40 24 40z"/><path d="M40 66h24" opacity=".5"/></g>' +
    '<g><path d="M12 100h96"/><path d="M22 100v-6M34 100v-9M46 100v-6M58 100v-9M70 100v-6M82 100v-9M94 100v-6" opacity=".85"/></g>' +
    '<g opacity=".85"><circle cx="98" cy="18" r="2.2"/><path d="M98 20l-9 14"/><path d="M98 20l9 14"/><path d="M89 34l-3 7"/><path d="M107 34l3 7"/></g>' +
    '<g opacity=".6"><path d="M18 26h12M24 20v12"/><path d="M14 58l10 10M24 58l-10 10"/></g>'),
  /* دين: محراب وقنديل وزخرفة */
  din: sv(
    '<g><path d="M18 104V58a34 34 0 0168 0v46"/><path d="M28 104V58a24 24 0 0148 0v46" opacity=".55"/><path d="M12 104h96"/></g>' +
    '<g opacity=".95"><path d="M100 12v9"/><path d="M92 21h16l-3 6h-10z"/><path d="M94 27h12l3 13a9 9 0 01-18 0z"/><path d="M97 46h6"/></g>' +
    '<g opacity=".8"><path d="M52 40v6"/><path d="M46 46h12l-2 5h-8z"/><path d="M48 51h8l2 9a6 6 0 01-12 0z"/></g>' +
    '<g opacity=".45"><path d="M104 78l4-7 4 7-4 7z"/><path d="M100 78h16M108 71v14"/></g>' +
    '<path d="M42 104v-9a8 8 0 0116 0v9" opacity=".35"/>'),
  /* تاريخ: هرم وعمود وشمس */
  hist: sv(
    '<g><path d="M10 98h100"/><path d="M14 98l28-46 28 46z"/><path d="M28 98l14-24 14 24" opacity=".55"/><path d="M42 52v46" opacity=".35"/></g>' +
    '<g opacity=".85"><path d="M84 98V54"/><path d="M77 54h14l-3-7H80z"/><path d="M74 47h20"/><path d="M80 68h8M80 80h8" opacity=".6"/></g>' +
    '<g opacity=".7"><circle cx="100" cy="24" r="10"/><path d="M100 8v-4M100 44v-4M84 24h-4M120 24h-4" opacity=".6"/></g>' +
    '<g opacity=".5"><path d="M22 22h10M27 17v10"/></g>'),
  /* جغرافيا: كرة وبوصلة */
  geo: sv(
    '<g><circle cx="48" cy="50" r="30"/><ellipse cx="48" cy="50" rx="13" ry="30" opacity=".6"/><path d="M18 50h60M23 34h50M23 66h50" opacity=".5"/></g>' +
    '<g opacity=".9"><path d="M92 62l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/></g>' +
    '<g opacity=".55"><path d="M92 96l4-6 4 6"/></g>' +
    '<g opacity=".45"><path d="M14 96h20M14 90h20M14 84h20"/></g>' +
    '<circle cx="48" cy="50" r="4" opacity=".7"/>'),
  /* علوم: دورق وذرة وأنبوب */
  sci: sv(
    '<g><path d="M40 20h16v18l15 32a9 9 0 01-8 13H33a9 9 0 01-8-13l15-32z"/><path d="M38 20h20" opacity=".8"/><path d="M29 66h38" opacity=".7"/><path d="M34 80h28" opacity=".35"/></g>' +
    '<g opacity=".8"><rect x="86" y="24" width="11" height="38" rx="5.5"/><path d="M86 33h11" opacity=".6"/><path d="M86 50h11" opacity=".4"/></g>' +
    '<g opacity=".7"><ellipse cx="88" cy="82" rx="20" ry="7" transform="rotate(-22 88 82)"/><ellipse cx="88" cy="82" rx="20" ry="7" transform="rotate(38 88 82)"/><circle cx="88" cy="82" r="3"/></g>' +
    '<circle cx="26" cy="18" r="1.8" opacity=".5"/><circle cx="70" cy="14" r="2.2" opacity=".4"/>'),
  /* تكنولوجيا: شاشة وشريحة ودائرة */
  tech: sv(
    '<g><rect x="12" y="22" width="66" height="44" rx="3"/><path d="M12 78h66M36 66v12M56 66v12"/><path d="M22 36h10M22 46h18M22 56h8" opacity=".6"/></g>' +
    '<g opacity=".9"><rect x="80" y="70" width="26" height="26" rx="2"/><path d="M80 77h-6M80 88h-6M106 77h6M106 88h6M87 70v-6M99 70v-6M87 96v6M99 96v6" opacity=".65"/></g>' +
    '<g opacity=".55"><path d="M88 26a15 15 0 0116 0"/><path d="M92 34a7 7 0 018 0"/><circle cx="96" cy="41" r="1.6"/></g>' +
    '<path d="M22 88h30" opacity=".4"/>'),
  /* منهج ممتع: زهر وكورة ونجمة */
  fun: sv(
    '<g><rect x="14" y="56" width="36" height="36" rx="6"/><circle cx="24" cy="66" r="2.6"/><circle cx="40" cy="82" r="2.6"/><circle cx="32" cy="74" r="2.6"/></g>' +
    '<g opacity=".85"><circle cx="80" cy="42" r="22"/><path d="M80 20v44M58 42h44" opacity=".3"/><path d="M69 29l11 7 11-7" opacity=".6"/><path d="M69 55l11-7 11 7" opacity=".35"/></g>' +
    '<g opacity=".7"><path d="M92 88l3 7 8 1-6 6 2 8-7-4-7 4 2-8-6-6 8-1z"/></g>' +
    '<g opacity=".4"><path d="M20 26l3 6 6 3-6 3-3 6-3-6-6-3 6-3z"/></g>'),
  /* فقه: سجادة وميزان */
  fiqh: sv(
    '<g><path d="M20 104V64a40 40 0 0180 0v40"/><path d="M30 104V64a30 30 0 0160 0v40" opacity=".55"/><path d="M14 104h92"/><path d="M60 40v-6" opacity=".5"/></g>' +
    '<g opacity=".9"><path d="M34 30h52"/><path d="M60 30v-8"/><path d="M34 30l-7 12h14z"/><path d="M86 30l-7 12h14z"/><circle cx="60" cy="18" r="3"/></g>' +
    '<g opacity=".6"><path d="M44 74h32v18H44z"/><path d="M60 74v18"/><path d="M48 82h8M64 82h8" opacity=".7"/></g>')
};
function coverArt(tab){ return COVER_ART[tab] || COVER_ART.ar; }

const TYPE_META = {
  book: { t:'كتاب', ico:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3z"/><path d="M19 16H8a3 3 0 00-3 3"/><path d="M9 8h6"/></svg>' },
  doc:  { t:'وثيقة', ico:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/><path d="M10 13h6M10 17h5"/></svg>' },
  card: { t:'كارت', ico:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 11h18"/><path d="M7 15h4"/></svg>' },
  load: { t:'حمولة', ico:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4"/><path d="M12 11v10"/></svg>' }
};
function typeChipHTML(kind){
  const m = TYPE_META[kind] || TYPE_META.card;
  return '<span class="tchip">' + m.ico + '<b>' + m.t + '</b></span>';
}

const SEAL_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.6" stroke-linejoin="round"><path d="M12 2l3 6 6 .8-4.5 4.4 1.1 6.3L12 16.6 6.4 19.5l1.1-6.3L3 8.8 9 8z"/></svg>';
function rarLevel(rar){ return (rar === 'legend') ? 'l' : (rar === 'rare' ? 'r' : 'c'); }
const METAL = { common:'#b9c0c7', rare:'#7fd4ff', legend:'#ffc43a' };
function metalOf(rar){ return METAL[rar] || METAL.common; }
let __covUID = 0;
function covBG(lv){
  const uid = ++__covUID;
  const lines = lv === 'l' ? 3 : (lv === 'r' ? 2 : 1);
  let fr = '';
  for(let i = 0; i < lines; i++)
    fr += '<rect x="' + (2 + i * 2) + '" y="' + (2 + i * 2) + '" width="' + (96 - i * 4) + '" height="' + (154 - i * 4) +
      '" fill="none" stroke="var(--mm)" stroke-width="' + (i ? 0.6 : 1) + '" opacity="' + (i ? 0.5 : 0.9) + '" vector-effect="non-scaling-stroke"/>';
  const corner = (x, y, r) => '<g transform="translate(' + x + ',' + y + ') rotate(' + r + ')">' +
    '<path d="M0 7 L0 0 L7 0" fill="none" stroke="var(--mm)" stroke-width="1" vector-effect="non-scaling-stroke"/>' +
    '<circle cx="0" cy="0" r="0.9" fill="var(--mm)"/></g>';
  return '<svg class="bcov-bg" viewBox="0 0 100 158" preserveAspectRatio="none">' +
    '<defs><pattern id="bp' + uid + '" width="9" height="9" patternUnits="userSpaceOnUse">' +
      '<path d="M4.5 0 L9 4.5 L4.5 9 L0 4.5 Z" fill="none" stroke="var(--mm)" stroke-width="0.22" opacity="0.24"/>' +
      '<circle cx="4.5" cy="4.5" r="2" fill="none" stroke="var(--mm)" stroke-width="0.2" opacity="0.2"/>' +
    '</pattern></defs>' +
    '<rect width="100" height="158" fill="url(#bp' + uid + ')"/>' + fr +
    corner(1, 1, 0) + corner(99, 1, 90) + corner(99, 157, 180) + corner(1, 157, 270) +
  '</svg>';
}
function covMed(lv){
  const rings = lv === 'l' ? 3 : (lv === 'r' ? 2 : 1);
  let r = '';
  for(let i = 0; i < rings; i++)
    r += '<circle cx="50" cy="50" r="' + (46 - i * 6) + '" fill="none" stroke="var(--mm)" stroke-width="' + (i ? 1 : 1.5) +
      '" opacity="' + (i ? 0.6 : 1) + '" vector-effect="non-scaling-stroke"/>';
  return '<svg class="bm" viewBox="0 0 100 100">' + r +
    '<rect x="28" y="28" width="44" height="44" fill="none" stroke="var(--mm)" stroke-width="1.2" vector-effect="non-scaling-stroke"/>' +
    '<rect x="28" y="28" width="44" height="44" fill="none" stroke="var(--mm)" stroke-width="1.2" transform="rotate(45 50 50)" vector-effect="non-scaling-stroke"/>' +
    '<circle cx="50" cy="50" r="26" fill="#0b0805" opacity=".6"/></svg>';
}
function covTB(){
  return '<svg viewBox="0 0 100 20" preserveAspectRatio="none">' +
    '<rect x="5" y="0.5" width="90" height="19" fill="#0b0805" opacity=".6" stroke="var(--mm)" stroke-width="1" vector-effect="non-scaling-stroke"/>' +
    '<path d="M5 10 L0 5.5 L0 14.5 Z" fill="var(--mm)"/><path d="M95 10 L100 5.5 L100 14.5 Z" fill="var(--mm)"/>' +
    '<path d="M8 3 L10.5 10 L8 17 M92 3 L89.5 10 L92 17" fill="none" stroke="var(--mm)" stroke-width="0.9" vector-effect="non-scaling-stroke"/>' +
  '</svg>';
}
function fitCover(el){
  if(!el || !el.isConnected) return;
  const t = el.querySelector('.bcov-tb>span'), d = el.querySelector('.bcov-dsc');
  if(!t) return;
  let tf = 9, df = 7.2;
  for(let i = 0; i < 10; i++){
    const over = el.scrollHeight > el.clientHeight + 1;
    const tLines = t.getBoundingClientRect().height / (tf * 1.15);
    if(!over && tLines <= 2.05) break;
    if(tf > 6.2){ tf = Math.max(6.2, tf - 0.4); t.style.fontSize = tf + 'px'; }
    if(el.scrollHeight > el.clientHeight + 1 && d && df > 6){ df = Math.max(6, df - 0.3); d.style.fontSize = df + 'px'; }
  }
}
function bookCover(bk, info, rar, kind){
  const tab = bk.tab || (info && info.id) || '';
  const lv = rarLevel(rar);
  const el = document.createElement('div');
  el.className = 'bcov bc-' + lv;
  el.style.setProperty('--mc', matColor(tab));
  const desc = bk.sub || bk.note || '';
  el.innerHTML =
    covBG(lv) +
    '<div class="bcov-badge">' + typeChipHTML(kind || 'book') + '</div>' +
    '<div class="bcov-med">' + covMed(lv) + '<span class="ci">' + coverArt(tab) + '</span></div>' +
    '<div class="bcov-tb">' + covTB() + '<span>' + (bk.name || '') + '</span></div>' +
    (desc ? '<div class="bcov-dsc">' + desc + '</div>' : '') +
    (lv === 'l' ? '<i class="bcov-seal">' + SEAL_SVG + '</i>' : '');
  requestAnimationFrame(() => fitCover(el));
  return el;
}

function bookObj(bk, info, opts){
  const rar = rarityOfBook(bk);
  const docs = bookDocs(bk);
  const owned = docs.filter(d => S.owned[d.id]).length;
  const left = docs.length - owned;
  const price = bookPriceNow(bk);

  const el = document.createElement('div');
  el.className = 'bobj r-' + rar;
  el.setAttribute('role', 'button'); el.tabIndex = 0; el.setAttribute('aria-label', bk.name);

  const pages = document.createElement('div'); pages.className = 'bpages'; el.appendChild(pages);
  const spine = document.createElement('div'); spine.className = 'bspine';
  const sp = document.createElement('span'); sp.textContent = bk.name; spine.appendChild(sp);
  el.appendChild(spine);

  el.style.setProperty('--mc', matColor(bk.tab || (info && info.id) || ''));
  el.classList.add('bc-' + rarLevel(rar));
  el.style.setProperty('--mm', metalOf(rar));
  const cover = document.createElement('div'); cover.className = 'bcover'; el.appendChild(cover);
  cover.appendChild(bookCover(bk, info, rar));

  const own = (opts && opts.chipText !== undefined) ? !!opts.owned : (price <= 0);
  const chip = document.createElement('span');
  chip.className = 'bprice' + (own ? ' own' : '');
  chip.textContent = (opts && opts.chipText !== undefined) ? opts.chipText : (price > 0 ? (ar(price) + ' ذهب') : 'معاك ✓');
  el.appendChild(chip);
  if(cover) cover.classList.add('has-chip');

  if(opts && opts.noOpen){ el.style.cursor = 'default'; el.tabIndex = -1; return el; }
  const open = () => openBookWithFx(el, bk, opts && opts.after);
  el.onclick = ev => { if(ev.target.closest('.cq')) return; open(); };
  el.onkeydown = e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); open(); } };
  return el;
}

function bookCard(bk, info){ return bookObj(bk, info); }

function crateObj(it, opts){
  opts = opts || {};
  const rar = opts.rarity || 'common';
  const lv = rarLevel(rar);
  const el = document.createElement('div');
  el.className = 'bobj crate r-' + rar + ' bc-' + lv;
  el.style.setProperty('--mm', metalOf(rar));

  const side = document.createElement('div'); side.className = 'bspine crside';
  const sp = document.createElement('span');
  sp.textContent = String(it.name || '').replace(/^حمولة\s*/, '') || (it.sub || '');
  side.appendChild(sp); el.appendChild(side);

  const cover = document.createElement('div'); cover.className = 'bcover'; el.appendChild(cover);
  const face = document.createElement('div'); face.className = 'bcov crate bc-' + lv;
  face.style.setProperty('--mm', metalOf(rar));
  face.innerHTML = covBG(lv) +
    '<div class="bcov-badge">' + typeChipHTML('load') + '</div>' +
    '<div class="bcov-med">' + covMed(lv) + '<span class="ci"></span></div>' +
    '<div class="bcov-tb">' + covTB() + '<span>' + (it.name || '') + '</span></div>' +
    (it.sub ? '<div class="bcov-dsc">' + it.sub + '</div>' : '');
  const ci = face.querySelector('.ci');
  if(ci) ci.appendChild(iconImg(it.icon || 'wood', 22));
  cover.appendChild(face);

  if(opts.chipText !== undefined){
    const chip = document.createElement('span');
    chip.className = 'bprice' + (opts.owned ? ' own' : '');
    chip.textContent = opts.chipText;
    el.appendChild(chip);
    face.classList.add('has-chip');
  }
  requestAnimationFrame(() => fitCover(face));
  return el;
}


function renderBookView(box, info, opts){
  opts = opts || {};
  const bk = opts.book || curBook;
  const docs = bookDocs(bk);
  const ownedN = docs.filter(d => S.owned[d.id]).length;
  const stampN = docs.filter(d => S.stamped[d.id]).length;
  const price = bookPriceNow(bk);
  const sum = bookSum(bk);

  const back = document.createElement('button');
  back.className = 'bkback';
  back.innerHTML = '<span>→</span> ' + (opts.backLabel || ('رجوع لمادة ' + info.name));
  back.onclick = () => { if(opts.onBack){ opts.onBack(); return; } curBook = null; renderCurriculum(true); };
  box.appendChild(back);

  const hero = document.createElement('div');
  hero.className = 'curhero bookhero';
  hero.innerHTML =
    '<div class="h"><b>' + bk.name + '</b><span>كتاب · ' + info.name + ' · ' + RARITY[rarityOfBook(bk)].name + '</span></div>' +
    (bk.sub ? '<div class="hsub">' + bk.sub + '</div>' : '') +
    '<div class="hline">' + docCountHTML(docs.length) + ' · معاك <b>' + ar(ownedN) + '</b> · مختمة <b>' + ar(stampN) + '</b> · ' +
      (price > 0 ? ('الكتاب كله <b>' + ar(price) + '</b> ذهب' + (sum > price ? ' بدل ' + ar(sum) + ' · خصم ١٥٪' : '')) : (docs.length ? 'كل وثائقه معاك' : 'لسه من غير وثائق')) + '</div>' +
    '<div class="bar"><i style="width:' + (docs.length ? Math.round(ownedN * 100 / docs.length) : 0) + '%"></i></div>' +
    '<div class="hnote">' + (price > 0
      ? 'سعر الوثيقة لوحدها زي ما هو، والكتاب كله أرخص ١٥٪. لو معاك جزء من الكتاب بتدفع فرق اللي فاضل بس.'
      : 'كل وثائق الكتاب معاك — افتح أي واحدة وابدأ الأسئلة.') + '</div>';
  const hrow = document.createElement('div'); hrow.className = 'bkrow';
  const mini = document.createElement('div'); mini.className = 'bkmini r-' + rarityOfBook(bk) + ' bc-' + rarLevel(rarityOfBook(bk));
  mini.style.setProperty('--mm', metalOf(rarityOfBook(bk)));
  mini.appendChild(bookCover(bk, info, rarityOfBook(bk)));
  hrow.appendChild(mini); hrow.appendChild(hero);
  box.appendChild(hrow);

  const left = docs.filter(d => !S.owned[d.id]).length;
  if(left && price > 0){
    const buyAll = document.createElement('button');
    buyAll.className = 'pgo buyall';
    buyAll.type = 'button';
    buyAll.textContent = 'اشتري الكتاب كله · ' + ar(price) + ' ذهب (خصم ١٥٪)';
    buyAll.disabled = price > S.res.gold;
    buyAll.onclick = () => { buyBook(bk); (opts.refresh || renderCurriculum)(); };
    box.appendChild(buyAll);
    if(buyAll.disabled){
      const why = document.createElement('div'); why.className = 'whynot';
      why.textContent = 'محتاج ' + ar(price) + ' ذهب ومعاك ' + ar(S.res.gold);
      box.appendChild(why);
    }
  }

  box.appendChild(planPanel(docs, bk.name));

  if(!docs.length){
    const em = document.createElement('div');
    em.className = 'empty';
    em.textContent = 'الكتاب ده لسه من غير وثائق.';
    box.appendChild(em);
  }
  const pend = docs.filter(d => S.owned[d.id] && !S.stamped[d.id] && !S.entered[d.id]);
  if(pend.length){
    const hint = document.createElement('button'); hint.className = 'baghint';
    hint.innerHTML = '<b>' + ar(pend.length) + '</b> ' + wdocs(pend.length) + ' من الكتاب ده لسه في الحقيبة — افتحها من هناك عشان تنزل المذاكرة';
    hint.onclick = () => { bagTab = 'docs'; showScreen('bag'); renderBagTab(); };
    box.appendChild(hint);
  }

  const dgrid = document.createElement('div'); dgrid.className = 'ygogrid';
  let shown = 0;
  docs.forEach(d => {
    const owned = !!S.owned[d.id], done = !!S.stamped[d.id];
    if(owned && !done && !S.entered[d.id]) return;
    shown++;
    const rar = rarityOfDoc(d);
    const cell = document.createElement('div'); cell.className = 'ygocell';
    if(done){
      cell.appendChild(ygoCard({ icon: bk.icon || 'curriculum', type: 'doc', family: 'مادة ' + d.subject, name: d.title,
        rbar: RARITY[rar].name, desc: descOfDoc(d), descShort: realLesson(d), meta: ar(d.questions.length) + ' أسئلة',
        effect: 'مختمة ✓ خلصت',
        onInfo: () => docInfo(d), badge: 'مختمة ✓', rarity: rar, noClamp: true }));
    } else if(owned){
      cell.appendChild(ygoCard({ icon: bk.icon || 'curriculum', type: 'doc', family: 'مادة ' + d.subject, name: d.title,
        rbar: RARITY[rar].name, desc: descOfDoc(d), descShort: realLesson(d), meta: ar(d.questions.length) + ' أسئلة',
        effect: 'معاك · دوس عليها وابدأ',
        onInfo: () => openDocument(d), badge: 'افتح', badgeClass: 'warn', rarity: rar, noClamp: true }));
    } else {
      const p = docPrice(d);
      cell.appendChild(ygoCard({
        icon: bk.icon || 'curriculum', type: 'doc', family: 'مادة ' + d.subject, name: d.title,
        rbar: RARITY[rar].name, desc: descOfDoc(d), descShort: realLesson(d), meta: ar(d.questions.length) + ' أسئلة',
        effect: p ? 'لسه مش معاك · دوس تعرف تمنها' : 'ببلاش — دوس وخدها',
        badge: p ? 'اشتري' : 'ببلاش', badgeClass: 'warn',
        disabled: false, onInfo: () => docInfo(d),
        rarity: rar, noClamp: true
      }));
    }
    dgrid.appendChild(cell);
  });
  ygoPad(dgrid, shown, 'مكان وثيقة');
  box.appendChild(dgrid);
  box.appendChild(decorBand());
  requestAnimationFrame(() => fitLines(box));
}


const TAH_TABS = ['map', 'friends', 'beasts'];
let tahTab = 'map';
function openTahaddi(tab){
  if(tab) tahTab = tab;
  showScreen('tahaddi');
}
function renderTahaddi(){
  renderVitals();
  const fr = $('#frIco'), bz = $('#bzIco');
  if(fr && !fr.childNodes.length) fr.appendChild(iconImg('hands', 26));
  if(bz && !bz.childNodes.length) bz.appendChild(iconCanvas('energy', 26));
  document.querySelectorAll('#tahTabs .ttab').forEach(b => b.classList.toggle('on', b.dataset.ttab === tahTab));
  TAH_TABS.forEach(t => {
    const el = $('#tah' + t.charAt(0).toUpperCase() + t.slice(1));
    if(el) el.classList.toggle('on', t === tahTab);
  });
  if(tahTab === 'map'){ renderMap(); setTimeout(() => { try{ drawMapLines(); }catch(e){} }, 40); }
  if(tahTab === 'beasts' && typeof renderBeasts === 'function'){ try{ renderBeasts(); }catch(e){} }
}
$('#tahTabs').addEventListener('click', e => {
  const b = e.target.closest('.ttab');
  if(!b) return;
  tahTab = b.dataset.ttab;
  renderTahaddi();
});
$('#navMarket').onclick = () => { mktBook = null; showScreen('market'); };
$('#navSeven').onclick = () => openTahaddi();
$('#navCurriculum').onclick = () => { curBook = null; showScreen('curriculum'); };

function applySettings(){
  const st = (S && S.settings) || {};
  document.documentElement.classList.toggle('rm', !!st.motion);
}
function renderMenu(){
  const st = (S && S.settings) || {};
  const sw1 = $('#swMotion'), sw2 = $('#swHaptic');
  if(sw1) sw1.classList.toggle('on', !!st.motion);
  if(sw2) sw2.classList.toggle('on', !!st.haptic);
  let size = 0;
  try{ size = storeSize(); }catch(e){}
  const info = $('#dataInfo');
  if(info) info.textContent = 'الحفظ محلي جوه المتصفح (' + ar(Math.max(1, Math.round(size/1024))) + ' كيلو بايت) · الوثائق المختمة ' +
    ar(Object.keys(S.stamped || {}).length) + ' من ' + ar(DOCS.length) + ' · المدن المفتوحة ' + ar(openCount()) + ' من ' + ar(CITIES.length);
}
function menuOpen(){ renderMenu(); show('#menuSheet'); }
function menuClose(){ hide('#menuSheet'); }
function resetGame(){
  if(!confirm('نبدأ من الأول؟ كل التقدم هيتمسح.')) return;
  S = freshState(); save(); applySettings();
  ['#docSheet', '#qSheet', '#cardSheet', '#useSheet', '#menuSheet'].forEach(hide);
  $('#docStart').disabled = false;
  $('#docCost').style.display = '';
  DOC = null; PENDING_CARD = null;
  growAt = 0; layerKey = ''; zoom = 1; panX = 0; panY = 0;
  mapZoom = 1; mapPanX = 0; mapPanY = 0;
  W = null;
  showScreen('city');
  renderTop(); renderBagTab();
  layout(); resize();
  toast('من الأول — الوثيقة على الأرض مستنياك');
}
$('#menuBtn').onclick = () => { $('#menuSheet').classList.contains('on') ? menuClose() : menuOpen(); };
$('#menuClose').onclick = menuClose;
$('#menuSheet').addEventListener('click', e => { if(e.target.id === 'menuSheet') menuClose(); });
$('#setMotion').onclick = () => { S.settings = S.settings || {}; S.settings.motion = !S.settings.motion; save(); applySettings(); renderMenu(); };
$('#setHaptic').onclick = () => { S.settings = S.settings || {}; S.settings.haptic = !S.settings.haptic; save(); renderMenu(); };

$('#dataReset').onclick = resetGame;
document.addEventListener('pointerdown', e => {
  if(!e.target.closest || !e.target.closest('button')) return;
  const st = (S && S.settings) || {};
  if(st.haptic && navigator.vibrate) navigator.vibrate(8);
}, {passive:true});

function boot(){
  load(); tickAll(); applySettings();
  if(!S.era || !ERA[S.era]) S.era = ERAS.length ? ERAS[0].id : null;
  showScreen('city');
  renderTop(); renderBagTab();
  setTimeout(() => { resize(); layout(); }, 60);
  requestAnimationFrame(frame);
  setInterval(() => {
    const before = JSON.stringify([S.res.health, S.res.energy]);
    tickAll();
    if(before !== JSON.stringify([S.res.health, S.res.energy])){ save(); renderTop(); }
    renderVitals();
    if(activeScreen === 'tahaddi' && tahTab === 'map') renderMap();
    if(activeScreen === 'world' && W) renderWorld();
  }, 15000);
  window.addEventListener('resize', () => { if(activeScreen === 'tahaddi' && tahTab === 'map') drawMapLines(); });

  const dev = (location.hash || '').replace('#dev:', '');
  if(dev === 'map') openTahaddi('map');
  else if(dev === 'world'){ S.docs = Math.max(S.docs, 1); S.sel = 'damascus'; openWorld('damascus'); }
  else if(dev === 'worldopen'){ S.docs = 2; S.cities.damascus.open = true; S.current = 'damascus'; W = { city: 'damascus' }; showScreen('world'); }
  else if(dev === 'bag'){ S.bag = ['land-1']; openBag(); }
  else if(dev === 'doc') openDocument(DOCBY['u1-l1-c1']);
  else if(dev === 'q'){ openDocument(DOCBY['u1-l1-c1']); hide('#docSheet'); beginQuestions(); }
  else if(dev === 'card'){ revealCard(CONTENT.cards[0]); }
  else if(dev === 'market') showScreen('market');
  else if(dev === 'curr') showScreen('curriculum');
  else if(dev === 'tahaddi') showScreen('tahaddi');
  else if(dev === 'used'){ S.stamped['u1-l1-c1'] = true; S.opened['u1-l1-c1'] = true; S.landUsed = 2; S.res.food = 1; S.res.water = 1; save(); renderTop(); }
}
window.MADINA = {
  get S(){ return S; },
  cityState, travelTo, openWorld, openCity, showScreen, openBag, openDocument, beginQuestions,
  buyRes, sellRes, takeDoc, renderMarket, renderCurriculum, DOCBY,
  setDocs(n){ S.docs = n; save(); renderTop(); renderMap(); },
  setEnergy(n){ S.res.energy = n; save(); renderTop(); renderMap(); },
  setAttempts(n){ S.res.energy = n; S.enTs = now(); save(); renderTop(); },
  setGold(n){ S.res.gold = n; save(); renderTop(); },
  save
};
/* ================== الأرض الزراعية ================== */
const FARM_H = 3600000;
const FARM_CROPS = [
  { id:'wheat',  name:'قمح',   season:'شتاء', months:[11,12,1,2,3,4],   growH:4,   waterH:2,   food:40, gold:0,  seedCost:6, spacing:'١٥ سم' },
  { id:'clover', name:'برسيم', season:'شتاء', months:[9,10,11,12,1,2,3,4], growH:3, waterH:1.5, food:28, gold:0,  seedCost:4, spacing:'٢٠ سم' },
  { id:'corn',   name:'ذرة',   season:'صيف',  months:[5,6,7,8,9],       growH:5,   waterH:3,   food:36, gold:0,  seedCost:7, spacing:'٢٥ سم' },
  { id:'cotton', name:'قطن',   season:'صيف',  months:[3,4,5,6,7,8],     growH:8,   waterH:4,   food:24, gold:15, seedCost:9, spacing:'٣٠ سم' },
  { id:'tomato', name:'طماطم', season:'خريف', months:[8,9,10,11],       growH:2.5, waterH:1.5, food:22, gold:0,  seedCost:5, spacing:'٤٠ سم' },
  { id:'okra',   name:'بامية', season:'صيف',  months:[4,5,6,7],         growH:4,   waterH:2,   food:26, gold:0,  seedCost:5, spacing:'٣٠ سم' }
];
const CROPBY = id => FARM_CROPS.find(c => c.id === id) || null;
const CROP_SVG = {
  wheat: '<svg viewBox="0 0 24 24"><path d="M12 23V9" stroke="#8a6a2a" stroke-width="1.4" fill="none"/><g fill="#e8c46a"><ellipse cx="9" cy="10" rx="2.6" ry="1.7" transform="rotate(-25 9 10)"/><ellipse cx="15" cy="10" rx="2.6" ry="1.7" transform="rotate(25 15 10)"/><ellipse cx="9" cy="14" rx="2.6" ry="1.7" transform="rotate(-25 9 14)"/><ellipse cx="15" cy="14" rx="2.6" ry="1.7" transform="rotate(25 15 14)"/><ellipse cx="12" cy="6.5" rx="1.9" ry="2.7"/></g></svg>',
  clover: '<svg viewBox="0 0 24 24"><path d="M12 23V13" stroke="#4d7a2a" stroke-width="1.6"/><g fill="#6fae3a"><circle cx="7.6" cy="10" r="4.2"/><circle cx="16.4" cy="10" r="4.2"/><circle cx="12" cy="6" r="4.2"/></g></svg>',
  corn: '<svg viewBox="0 0 24 24"><path d="M12 2c3 2 4 6 4 10s-1 8-4 10c-3-2-4-6-4-10s1-8 4-10z" fill="#f0c33c"/><path d="M8 7c-2 2-3 5-3 8 2 0 3-2 3-4z" fill="#5f9b3a"/><path d="M16 7c2 2 3 5 3 8-2 0-3-2-3-4z" fill="#5f9b3a"/><path d="M10 7v14M14 7v14" stroke="#c99a20" stroke-width=".7"/></svg>',
  cotton: '<svg viewBox="0 0 24 24"><g fill="#e9e4d6"><circle cx="8.6" cy="11" r="4.2"/><circle cx="15.4" cy="11" r="4.2"/><circle cx="12" cy="7.4" r="4"/><circle cx="12" cy="14" r="3.6"/></g><path d="M12 17.5v5" stroke="#8a6a2a" stroke-width="1.5"/></svg>',
  tomato: '<svg viewBox="0 0 24 24"><circle cx="12" cy="14.5" r="7" fill="#d94a3a"/><path d="M12 7.5l-2.2-3.2 2.2 1 2.2-1z" fill="#5f9b3a"/><path d="M7.6 9.6c1.2-1 3.2-1 4.4 0" stroke="#5f9b3a" stroke-width="1.2" fill="none"/></svg>',
  okra: '<svg viewBox="0 0 24 24"><path d="M14.5 2.5c3 3 3 9 0 14-2 3-5 5-8 5 0-4 1-8 3-11 2-3 3-6 5-8z" fill="#5f9b3a"/><path d="M15.5 3.5l2.4-2.2" stroke="#4d7a2a" stroke-width="1.6"/></svg>'
};
function cropSVG(id){ return CROP_SVG[id] || CROP_SVG.wheat; }

function farmState(){
  if(!S.farm || !Array.isArray(S.farm.plots)) S.farm = { plots:[null,null,null], seeds:{} };
  while(S.farm.plots.length < 3) S.farm.plots.push(null);
  if(!S.farm.seeds) S.farm.seeds = {};
  FARM_CROPS.forEach(c => { if(typeof S.farm.seeds[c.id] !== 'number') S.farm.seeds[c.id] = 2; });
  return S.farm;
}
function monthNow(){ return new Date(now()).getMonth() + 1; }
function seasonName(m){ m = m || monthNow(); return (m === 12 || m <= 2) ? 'شتاء' : (m <= 5 ? 'ربيع' : (m <= 8 ? 'صيف' : 'خريف')); }
function cropInSeason(c){ return c.months.indexOf(monthNow()) >= 0; }
function fmtLeft(ms){ const m = Math.max(0, Math.ceil(ms / 60000)); const h = Math.floor(m / 60), mm = m % 60; return h ? (ar(h) + ' س' + (mm ? ' ' + ar(mm) + ' د' : '')) : (ar(m) + ' د'); }
function healthMult(h){ return h >= 80 ? 1 : (h >= 50 ? 0.7 : 0.4); }
function plotInfo(p){
  if(!p) return { st:'empty' };
  const c = CROPBY(p.crop); if(!c) return { st:'empty' };
  const t = now(), growMs = c.growH * FARM_H, waterMs = c.waterH * FARM_H;
  const age = t - p.at;
  const missed = Math.max(0, Math.floor((t - p.wateredAt) / waterMs) - 1);
  const health = Math.max(0, 100 - missed * 30);
  const ready = age >= growMs;
  const needWater = (t - p.wateredAt) >= waterMs;
  return { st: health <= 0 ? 'dead' : (ready ? 'ready' : 'grow'), crop:c, age:age, growMs:growMs, waterMs:waterMs,
           health:health, ready:ready, needWater:needWater, left:Math.max(0, growMs - age) };
}
const FARM_Q = {
  soil: [
    { q:'إيه اللي بيمسك جذور النبات في الأرض؟', a:['التربة','الهوا','الشمس','الضوء'], c:0, why:'التربة بتثبّت الجذور وبتديها الماء والأملاح.' },
    { q:'أي نوع تربة أحسن للزرع؟', a:['تربة طينية ثقيلة','تربة صفراء خفيفة','تربة رملية جافة','تربة فيها طين ورمل مع بعض'], c:3, why:'التربة الطميية اللي فيها طين ورمل بتشيل ماء وهوا للجذور أحسن من غيرها.' },
    { q:'النبات بيصنع غذاؤه من إيه؟', a:['الماء والأملاح بس','ضوء الشمس والماء وثاني أكسيد الكربون','التربة','الهوا بس'], c:1, why:'البناء الضوئي محتاج ضوء الشمس والماء وثاني أكسيد الكربون.' }
  ],
  water: [
    { q:'النبات بياخد الماء من التربة عن طريق إيه؟', a:['الجذور','الأوراق','الساق','الزهرة'], c:0, why:'الجذور هي اللي بتمتص الماء والأملاح من التربة.' },
    { q:'لو الأرض عطشانة زيادة، إيه اللي بيحصل للزرع؟', a:['بيدبل ويضعف','بيكبر أسرع','مفيش فرق','بيبقى أحلى'], c:0, why:'قلة الماء بتوقف النمو وبتخلي الأوراق تدبل.' },
    { q:'أحسن وقت لري الزرع في الصيف؟', a:['الصبح بدري أو بعد المغرب','وقت الظهر','نص الليل','مش مهم'], c:0, why:'وقت الظهر الماء بيتبخر بسرعة.' },
    { q:'الماء الزيادة عن حاجة الأرض بتعمل إيه؟', a:['بتغرق الجذور وتخنقها','بتساعد بس','مفيش ضرر','بتخلي الطعم أحلى'], c:0, why:'الغرق بيمنع الهوا عن الجذور فبتتخنق.' }
  ],
  harvest: [
    { q:'ليه بنحصد المحصول في وقته؟', a:['عشان يبقى في أحسن جودة وميتلفش','عشان الأرض تفضى','عشان نوفر بذور','مفيش سبب'], c:0, why:'التأخير بيخلي المحصول يبوظ أو يتأثر بالحرارة والرطوبة.' },
    { q:'إيه اللي بيخلي أرض مصر الزراعية غنية؟', a:['الطمي اللي بييجي مع فيضان النيل','الأمطار الغزيرة','الرمال','الملح'], c:0, why:'طمي النيل هو اللي كوّن الأرض الخصبة في الوادي والدلتا.' },
    { q:'الدورة الزراعية يعني إيه؟', a:['زرع محصول مختلف كل موسم في نفس الأرض','زرع نفس المحصول دايمًا','سقي الأرض كل يوم','ترك الأرض فاضية'], c:0, why:'تبديل المحاصيل بيمنع استنزاف التربة وبيقلل الحشرات.' },
    { q:'أي محصول من دول بيحتاج مياه أقل؟', a:['القطن','الأرز','قصب السكر','البرسيم'], c:0, why:'القطن بيتحمل العطش أكتر من الأرز والقصب.' },
    { q:'البذور محتاجة إيه عشان تنبت؟', a:['ماء ودفا وهوا','ضوء قوي بس','ملح','برودة'], c:0, why:'الإنبات محتاج ماء وحرارة مناسبة وهوا.' }
  ]
};
function pickQ(list){ return list[Math.floor(Math.random() * list.length)]; }
function seasonQ(c){
  const opts = ['شتاء','ربيع','صيف','خريف'];
  return { q:'إمتى الموسم المناسب لزراعة ' + c.name + ' في مصر؟', a:opts, c:Math.max(0, opts.indexOf(c.season)),
           why:c.name + ' بيتزرع في ' + c.season + '.' };
}
let farmPlotIdx = -1;
function openFarm(){ showScreen('farm'); renderFarm(); }
function updateFarmDot(){
  const btn = $('#farmBtn'); if(!btn) return;
  const f = farmState();
  const any = f.plots.some(pl => { if(!pl) return false; const i = plotInfo(pl); return i.st === 'ready' || i.needWater; });
  btn.classList.toggle('has', !!any);
}
function renderFarm(){
  const f = farmState();
  const box = $('#fmPlots'); if(!box) return;
  box.innerHTML = '';
  f.plots.forEach((pl, i) => box.appendChild(plotCard(pl, i)));
  const sum = $('#fmSummary');
  if(sum){
    const infos = f.plots.map(pl => pl ? plotInfo(pl) : null);
    const ready = infos.filter(i => i && i.st === 'ready').length;
    const grow = infos.filter(i => i && i.st === 'grow').length;
    const seeds = FARM_CROPS.map(c => c.name + ' ' + ar(f.seeds[c.id] || 0)).join(' · ');
    sum.innerHTML =
      '<div class="row"><span class="hlabel">مخزون المدينة</span><span class="counter">' + ar(S.res.food || 0) + ' طعام</span></div>' +
      '<div class="fm-line">الموسم دلوقتي <b>' + seasonName() + '</b> · في الأرض <b>' + ar(grow) + '</b> · جاهز للحصاد <b>' + ar(ready) + '</b></div>' +
      '<div class="fm-line">بذورك: ' + seeds + '</div>';
  }
  const sea = $('#fmSeason');
  if(sea){
    const inS = FARM_CROPS.filter(c => cropInSeason(c));
    sea.innerHTML = '<div class="hlabel">المتاح تزرعه دلوقتي</div>' +
      '<div class="fchips">' + inS.map(c => '<span class="fchip">' + cropSVG(c.id) + '<b>' + c.name + '</b></span>').join('') + '</div>' +
      '<div class="fsteps"><b>ازرع</b> ← <b>اسقي</b> ← <b>احصد</b> · كل خطوة فيها سؤال قصير</div>';
  }
  const tips = $('#fmTips');
  if(tips) tips.innerHTML = '<div class="hlabel">قواعد الأرض</div><div class="fm-line">لكل محصول موسم وفاصل ري. زراعة في غير الموسم تنزّل الإنتاج ٤٠٪. لو فات الري مرة صحة الزرع تنزل ٣٠، ولو وصلت صفر المحصول يضيع. الحصاد يدخل طعام للمدينة وبذور وفرصة كارت.</div>';
  updateFarmDot();
}
function plotCard(pl, i){
  const el = document.createElement('div');
  el.className = 'plot';
  const info = pl ? plotInfo(pl) : { st:'empty' };
  if(info.st === 'empty'){
    el.innerHTML = '<div class="pico"><svg viewBox="0 0 24 24"><path d="M4 19h16" stroke="#5a4326" stroke-width="1.6"/><path d="M7 19c0-3 2-5 5-5s5 2 5 5" stroke="#5a4326" stroke-width="1.4" fill="none"/><path d="M12 14V8" stroke="#7a5a2a" stroke-width="1.3"/><path d="M12 9c-2 0-3-1-3-3 2 0 3 1 3 3z" fill="#6fae3a"/></svg></div>' +
      '<div class="pnm">حوض ' + ar(i + 1) + '</div><div class="pst">فاضي</div>' +
      '<button class="pbtn main" type="button">ازرع</button>';
    el.querySelector('.pbtn').onclick = () => openCropSheet(i);
    return el;
  }
  const c = info.crop;
  if(info.st === 'dead'){
    el.classList.add('dead');
    el.innerHTML = '<div class="pico">' + cropSVG(c.id) + '</div><div class="pnm">' + c.name + '</div>' +
      '<div class="pst">المحصول ضاع من العطش</div><button class="pbtn" type="button">اقلع</button>';
    el.querySelector('.pbtn').onclick = () => { const f = farmState(); f.plots[i] = null; save(); renderFarm(); };
    return el;
  }
  if(info.st === 'ready'){
    el.classList.add('ready');
    el.innerHTML = '<div class="pico">' + cropSVG(c.id) + '</div><div class="pnm">' + c.name + '</div>' +
      '<div class="pst">جاهز للحصاد · صحة ' + ar(info.health) + '٪</div>' +
      '<div class="pbar"><i style="width:100%"></i></div><div class="pbar hp"><i style="width:' + info.health + '%"></i></div>' +
      '<button class="pbtn main" type="button">احصد</button>';
    el.querySelector('.pbtn').onclick = () => harvestTap(i);
    return el;
  }
  if(info.needWater) el.classList.add('need');
  const prog = Math.max(2, Math.min(100, Math.round(info.age * 100 / info.growMs)));
  el.innerHTML = '<div class="pico">' + cropSVG(c.id) + '</div><div class="pnm">' + c.name + '</div>' +
    '<div class="pst">' + (info.needWater ? 'عطشان · اسقي' : 'باقي ' + fmtLeft(info.left)) + '</div>' +
    '<div class="pbar"><i style="width:' + prog + '%"></i></div><div class="pbar hp"><i style="width:' + info.health + '%"></i></div>' +
    '<button class="pbtn' + (info.needWater ? ' main' : '') + '" type="button">اسقي</button>';
  el.querySelector('.pbtn').onclick = () => waterTap(i);
  return el;
}
function openCropSheet(i){
  farmPlotIdx = i;
  const f = farmState();
  const box = $('#cropBox'); if(!box) return;
  box.innerHTML = '<div class="sh-title">اختار محصول للحوض ' + ar(i + 1) + '</div>' +
    '<div class="sh-note">الموسم دلوقتي ' + seasonName() + '. الزرع في غير موسمه بينزل إنتاجه ٤٠٪.</div>' +
    '<div id="cropList"></div>' +
    '<button class="btn block" id="cropClose" type="button" style="margin-top:4px">إلغاء</button>';
  const list = box.querySelector('#cropList');
  FARM_CROPS.forEach(c => {
    const inS = cropInSeason(c), seeds = f.seeds[c.id] || 0, canBuy = (S.res.gold || 0) >= c.seedCost;
    const row = document.createElement('div');
    row.className = 'crow' + (inS ? '' : ' off');
    row.innerHTML = '<span class="ci">' + cropSVG(c.id) + '</span>' +
      '<span class="cn"><b>' + c.name + '</b><span>' + c.season + ' · نمو ' + ar(c.growH) + ' س · ري كل ' + ar(c.waterH) + ' س · إنتاج ' + ar(c.food) + (c.gold ? ' + ' + ar(c.gold) + ' ذهب' : '') + ' · مسافة ' + c.spacing + '</span>' +
      '<span class="csd">' + (seeds ? ('عندك ' + ar(seeds) + ' بذرة') : ('مش عندك بذور')) + '</span></span>' +
      '<button class="cb" type="button">' + (seeds ? 'ازرع' : ('بذرة بـ' + ar(c.seedCost) + ' ذهب')) + '</button>';
    const btn = row.querySelector('.cb');
    if(!seeds && !canBuy) btn.disabled = true;
    btn.onclick = () => { hide('#cropSheet'); tryPlant(i, c); };
    list.appendChild(row);
  });
  box.querySelector('#cropClose').onclick = () => hide('#cropSheet');
  show('#cropSheet');
}
function tryPlant(i, c){
  const f = farmState();
  if(!(f.seeds[c.id] || 0)){
    if((S.res.gold || 0) < c.seedCost){ toast('مش معاك ذهب يكفي بذرة ' + c.name, 'bad'); return; }
    S.res.gold = (S.res.gold || 0) - c.seedCost; f.seeds[c.id] = 1; renderTop();
  }
  askSeq([seasonQ(c), pickQ(FARM_Q.soil)], () => doPlant(i, c));
}
function doPlant(i, c){
  const f = farmState();
  f.seeds[c.id] = Math.max(0, (f.seeds[c.id] || 0) - 1);
  const off = !cropInSeason(c);
  f.plots[i] = { crop: c.id, at: now(), wateredAt: now(), off: off };
  save(); renderFarm();
  toast(off ? ('زرعت ' + c.name + ' في غير موسمه — الإنتاج هينزل ٤٠٪') : ('زرعت ' + c.name + ' في موسمه ✓'), off ? 'bad' : 'good');
}
function waterTap(i){
  const f = farmState(), pl = f.plots[i]; if(!pl) return;
  const c = CROPBY(pl.crop); if(!c) return;
  askSeq([pickQ(FARM_Q.water)], () => {
    pl.wateredAt = now(); save(); renderFarm();
    toast('سقيت ' + c.name + ' ✓', 'good');
  });
}
function harvestTap(i){
  const f = farmState(), pl = f.plots[i]; if(!pl) return;
  const info = plotInfo(pl), c = info.crop;
  askSeq([pickQ(FARM_Q.harvest), pickQ(FARM_Q.harvest)], (okN) => {
    const hm = healthMult(info.health), sm = pl.off ? 0.6 : 1;
    const food = Math.round(c.food * hm * sm) + okN * 5;
    const gold = Math.round((c.gold || 0) * hm * sm);
    S.res.food = (S.res.food || 0) + food;
    if(gold) S.res.gold = (S.res.gold || 0) + gold;
    f.seeds[c.id] = (f.seeds[c.id] || 0) + 2;
    f.plots[i] = null;
    let msg = 'حصاد ' + c.name + ': +' + ar(food) + ' طعام' + (gold ? (' و +' + ar(gold) + ' ذهب') : '') + ' · +٢ بذرة';
    if(Math.random() < 0.2){ try{ drawCard('land'); msg += ' · وكارت من الحصاد!'; }catch(e){} }
    save(); renderTop(); renderFarm();
    toast(msg, 'good');
  });
}
function askQuestion(q, cb){
  const box = $('#qBox'); if(!box) return;
  box.innerHTML = '<div class="sh-title">سؤال قصير</div><div class="qq">' + q.q + '</div><div id="qOpts"></div><div class="qwhy" id="qWhy"></div>';
  const opts = box.querySelector('#qOpts');
  let done = false;
  q.a.forEach((txt, idx) => {
    const b = document.createElement('button'); b.className = 'qo'; b.type = 'button'; b.textContent = txt;
    b.onclick = () => {
      if(done) return; done = true;
      const right = idx === q.c;
      b.classList.add(right ? 'ok' : 'no');
      if(!right && opts.children[q.c]) opts.children[q.c].classList.add('ok');
      box.querySelector('#qWhy').textContent = (right ? 'صح. ' : ('الصح: ' + q.a[q.c] + '. ')) + (q.why || '');
      setTimeout(() => { hide('#qSheet'); cb(right); }, 850);
    };
    opts.appendChild(b);
  });
  show('#qSheet');
}
function askSeq(qs, done){
  let i = 0, ok = 0;
  (function step(){
    if(i >= qs.length){ done(ok); return; }
    const q = qs[i++];
    askQuestion(q, r => { if(r) ok++; setTimeout(step, 90); });
  })();
}
try{ $('#farmBtn').onclick = openFarm; $('#farmBtn .fbico').innerHTML = cropSVG('wheat'); }catch(e){}
setInterval(() => { try{ if(activeScreen === 'farm') renderFarm(); else updateFarmDot(); }catch(e){} }, 20000);

boot();
try{ settleAuction(); }catch(e){}



/* =====================================================================
   محرر المحتوى + تحدي الوحوش  (النسخة ١٨)
   كل المحتوى بيتقرا من CONTENT، والتعديل بيتحفظ في madina_content_v2
   ===================================================================== */
(function(){
  'use strict';
  const KEY = 'madina_content_v2';
  const TXT = () => (CONTENT.texts && CONTENT.texts.texts) || {};
  const t = (k, f) => TXT()[k] || f;
  const el = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

  /* ---------- حفظ ---------- */
  function persist(){
    try{ localStorage.setItem(KEY, JSON.stringify(CONTENT)); return true; }
    catch(e){ toast('المتصفح رفض الحفظ'); return false; }
  }
  function bump(){
    if(CONTENT.meta) CONTENT.meta.contentEdited = new Date().toISOString().slice(0, 10);
    persist();
    try{ if(typeof renderTop === 'function') renderTop(); }catch(e){}
  }

  /* ================= تحدي الوحوش ================= */
  const monsters = () => (CONTENT.monsters && CONTENT.monsters.monsters) || [];
  let BT = null;

  window.renderBeasts = function(){
    const box = el('bzList');
    if(!box) return;
    const city = (S && S.city) || 'cairo';
    const here = monsters().filter(m => m.city === city);
    const list = here.length ? here : monsters();
    el('bzTitle').textContent = t('beastTitle', 'تحدي الوحوش');
    el('bzBody').textContent = list.length ? t('beastBody', '') : t('beastEmpty', 'لسه مفيش وحش هنا.');
    box.innerHTML = list.map(m => {
      const pool = battlePool(m).length;
      return '<button class="edrow" data-mon="' + esc(m.id) + '">' +
        '<span class="en">' + esc(m.name) + '</span>' +
        '<span class="et">' + esc(CITY[m.city] ? CITY[m.city].name : '') + ' · ' + ar(m.hp) + ' سؤال · ' + ar(m.gold) + ' ذهب' +
        (pool ? '' : ' · مفيش أسئلة') + '</span></button>';
    }).join('') || '<div class="ednote">' + esc(t('beastEmpty', '')) + '</div>';
    [...box.querySelectorAll('[data-mon]')].forEach(b => {
      b.onclick = () => {
        const mon = monsters().find(x => x.id === b.getAttribute('data-mon'));
        if(mon) startBattle(mon);
      };
    });
    const note = el('bzNote');
    if(note) note.textContent = t('beastSoon', '');
  };

  function battlePool(mon){
    const pool = [];
    const bad = (S && S.mistakes) || {};
    Object.keys(bad).forEach(k => {
      const rec = bad[k];
      const d = DOCBY[rec.doc];
      if(d && d.cat === mon.cat && d.questions && d.questions[rec.i]) pool.push({q: d.questions[rec.i], doc: d.id, fromMistake: true});
    });
    DOCS.forEach(d => {
      if(d.cat !== mon.cat || !d.questions) return;
      d.questions.forEach(q => { if(!pool.some(x => x.q.q === q.q)) pool.push({q: q, doc: d.id, fromMistake: false}); });
    });
    return pool.slice(0, Math.max(mon.hp, 4));
  }

  function startBattle(mon){
    const pool = battlePool(mon);
    if(!pool.length){ toast('مفيش أسئلة في المادة دي'); return; }
    BT = { mon: mon, hp: Math.min(mon.hp, pool.length), php: 100, qs: pool, i: 0, right: 0, wrong: 0 };
    show('#btSheet');
    renderBattle();
  }

  function renderBattle(){
    if(!BT) return;
    el('btName').textContent = BT.mon.name;
    el('btHp').style.width = Math.max(0, (BT.hp / BT.mon.hp) * 100) + '%';
    el('btPhp').style.width = Math.max(0, BT.php) + '%';
    const cur = BT.qs[BT.i];
    el('btFrom').textContent = cur.fromMistake ? 'من اللي غلطت فيه' : (DOCBY[cur.doc] ? DOCBY[cur.doc].title : '');
    el('btQ').textContent = cur.q.q;
    el('btFb').innerHTML = '';
    el('btOpts').innerHTML = (cur.q.a || []).map((o, i) =>
      '<button class="btn ghost block" data-opt="' + i + '" style="margin-top:6px;text-align:right">' + esc(o) + '</button>').join('');
    [...el('btOpts').querySelectorAll('[data-opt]')].forEach(b => {
      b.onclick = () => battleAnswer(Number(b.getAttribute('data-opt')), b);
    });
  }

  function battleAnswer(i, btn){
    const cur = BT.qs[BT.i];
    const q = cur.q;
    const opts = [...el('btOpts').querySelectorAll('[data-opt]')];
    opts.forEach(o => o.disabled = true);
    const fb = el('btFb');
    if(i === q.c){
      BT.right++; BT.hp = Math.max(0, BT.hp - 1);
      btn.classList.add('ok');
      fb.className = 'feedback ok';
      fb.innerHTML = '<b>غلبت.</b> ' + esc(q.why || '');
    } else {
      BT.wrong++; BT.php = Math.max(0, BT.php - 10);
      btn.classList.add('bad');
      opts[q.c] && opts[q.c].classList.add('ok');
      fb.className = 'feedback bad';
      fb.innerHTML = '<b>غلبك.</b> التركيز − ١٠٪. ' + esc(q.why || '');
      try{
        S.mistakes = S.mistakes || {};
        S.mistakes[cur.doc + '|' + BT.qs[BT.i]] = { doc: cur.doc, i: 0, t: Date.now() };
        save();
      }catch(e){}
    }
    const next = document.createElement('button');
    next.className = 'btn block';
    next.style.marginTop = '8px';
    const done = BT.hp <= 0 || BT.php <= 0 || BT.i >= BT.qs.length - 1;
    next.textContent = done ? 'خلص' : 'السؤال اللي بعده';
    next.onclick = () => {
      if(BT.hp <= 0 || BT.php <= 0 || BT.i >= BT.qs.length - 1){ endBattle(); return; }
      BT.i++; renderBattle();
    };
    fb.appendChild(next);
    renderBattleHp();
  }

  function renderBattleHp(){
    el('btHp').style.width = Math.max(0, (BT.hp / BT.mon.hp) * 100) + '%';
    el('btPhp').style.width = Math.max(0, BT.php) + '%';
  }

  function endBattle(){
    const win = BT.hp <= 0 && BT.php > 0;
    let msg;
    if(win){
      S.res = S.res || {};
      S.res.gold = (S.res.gold || 0) + (BT.mon.gold || 0);
      try{ save(); }catch(e){}
      msg = '<b>كسبت.</b> خدت ' + ar(BT.mon.gold || 0) + ' ذهب. الوحش كان بيتبني من ' +
        ar(BT.wrong) + ' غلطة، وضربته ' + ar(BT.right) + ' مرة.';
    } else if(BT.php <= 0){
      msg = '<b>خسرت.</b> الوحش قوي. راجع الأسئلة اللي غلطت فيها وحاربه تاني.';
    } else {
      msg = '<b>خلصت الأسئلة.</b> الوحش لسه واقف. محتاج إجابات أكتر.';
    }
    el('btOpts').innerHTML = '';
    el('btQ').textContent = '';
    el('btFb').className = 'feedback';
    el('btFb').innerHTML = msg + '<button class="btn block" id="btClose" style="margin-top:10px">تمام</button>';
    el('btClose').onclick = () => { hide('#btSheet'); BT = null; };
    try{ renderTop(); }catch(e){}
  }

  /* ================= محرر المحتوى ================= */
  let edTab = 'docs', edDocId = null;

  function edOpen(){ edTab = 'docs'; edDocId = null; renderEditor(); show('#edSheet');
    const v = el('edVer'); if(v) v.textContent = t('versionLabel', v.textContent); }

  function renderEditor(){
    el('edTabs').innerHTML = [['docs','الوثائق'],['cards','الكروت'],['mons','الوحوش'],['txts','النصوص']]
      .map(([k, n]) => '<button class="edtab' + (edTab === k ? ' on' : '') + '" data-tab="' + k + '">' + n + '</button>').join('');
    [...el('edTabs').querySelectorAll('[data-tab]')].forEach(b => {
      b.onclick = () => { edTab = b.getAttribute('data-tab'); edDocId = null; renderEditor(); };
    });
    const body = el('edBody');
    if(edTab === 'docs') body.innerHTML = edDocId ? docForm(edDocId) : docList();
    if(edTab === 'cards') body.innerHTML = cardList();
    if(edTab === 'mons') body.innerHTML = monList();
    if(edTab === 'txts') body.innerHTML = txtList();
    wireEditor();
  }

  function docList(){
    const rows = CONTENT.documents.map(d =>
      '<button class="edrow" data-doc="' + esc(d.id) + '"><span class="en">' + esc(d.title) + '</span>' +
      '<span class="et">' + esc(d.subject || '') + ' · ' + ar((d.questions || []).length) + ' سؤال</span></button>').join('');
    return '<div class="ednote">' + ar(CONTENT.documents.length) + ' وثيقة. دوس على أي واحدة تعدّلها.</div>' +
      '<div class="edlist">' + rows + '</div>';
  }

  function docForm(id){
    const d = CONTENT.documents.find(x => x.id === id);
    if(!d) return '<div class="ednote">الوثيقة مش موجودة.</div>';
    const qs = (d.questions || []).map((q, i) =>
      '<div class="edq" data-q="' + i + '">' +
      '<label class="edf"><span>السؤال ' + ar(i + 1) + '</span><input data-f="q" value="' + esc(q.q) + '"></label>' +
      (q.a || []).map((o, j) => '<label class="edf"><span>اختيار ' + ar(j + 1) + (q.c === j ? ' · الصح' : '') + '</span><input data-f="a' + j + '" value="' + esc(o) + '"></label>').join('') +
      '<label class="edf"><span>ليه هي صح</span><input data-f="why" value="' + esc(q.why || '') + '"></label>' +
      '<label class="edf"><span>الإجابة الصح</span><select data-f="c">' + [0,1,2,3].map(j => '<option value="' + j + '"' + (q.c === j ? ' selected' : '') + '>اختيار ' + ar(j + 1) + '</option>').join('') + '</select></label>' +
      '<button class="btn ghost block" data-delq="' + i + '" style="margin-top:4px">امسح السؤال</button></div>').join('');
    return '<div class="edacts"><button class="btn ghost" data-back="1">رجوع للقائمة</button>' +
      '<button class="btn" data-savedoc="1">حفظ</button></div>' +
      '<label class="edf"><span>العنوان</span><input data-f="title" value="' + esc(d.title) + '"></label>' +
      '<label class="edf"><span>المادة</span><input data-f="subject" value="' + esc(d.subject || '') + '"></label>' +
      '<label class="edf"><span>الدرس</span><input data-f="lesson" value="' + esc(d.lesson || '') + '"></label>' +
      '<label class="edf"><span>الندرة</span><select data-f="kind">' + ['عادية','نادرة','أثرية'].map(k => '<option' + (d.kind === k ? ' selected' : '') + '>' + k + '</option>').join('') + '</select></label>' +
      '<label class="edf"><span>تكلفة الفتح (طاقة)</span><input data-f="openCost" type="number" value="' + esc(d.openCost || 10) + '"></label>' +
      '<label class="edf"><span>نص الوثيقة (سطر لكل سطر)</span><textarea data-f="body" rows="5">' + esc((d.body || []).join('\n')) + '</textarea></label>' +
      '<div class="ednote">الأسئلة</div>' + qs +
      '<button class="btn ghost block" data-addq="1" style="margin-top:6px">سؤال جديد</button>';
  }

  function saveDoc(){
    const d = CONTENT.documents.find(x => x.id === edDocId);
    if(!d) return;
    const f = (k) => { const n = el('edBody').querySelector('[data-f="' + k + '"]'); return n ? n.value.trim() : ''; };
    d.title = f('title') || d.title;
    d.subject = f('subject');
    d.lesson = f('lesson');
    d.kind = f('kind') || d.kind;
    d.openCost = Number(f('openCost')) || d.openCost;
    d.body = f('body').split('\n').map(s => s.trim()).filter(Boolean);
    [...el('edBody').querySelectorAll('[data-q]')].forEach(box => {
      const i = Number(box.getAttribute('data-q'));
      const q = d.questions[i];
      if(!q) return;
      const val = (k) => { const n = box.querySelector('[data-f="' + k + '"]'); return n ? n.value.trim() : ''; };
      q.q = val('q');
      q.a = [0,1,2,3].map(j => val('a' + j)).filter(Boolean);
      q.why = val('why');
      const c = Number(val('c'));
      q.c = (c >= 0 && c < q.a.length) ? c : 0;
    });
    d.questions = d.questions.filter(q => q.q);
    bump();
    toast('الوثيقة اتحفظت');
    edDocId = null; renderEditor();
  }

  function cardList(){
    const rows = CONTENT.cards.map(c =>
      '<button class="edrow" data-card="' + esc(c.id) + '"><span class="en">' + esc(c.name) + '</span>' +
      '<span class="et">' + esc(c.family) + ' · ' + esc(c.tier) + '</span></button>').join('');
    return '<div class="ednote">' + ar(CONTENT.cards.length) + ' كارت في ' + ar((CONTENT.cardFamilies || []).length) + ' عائلة.</div>' +
      '<div class="edlist">' + rows + '</div>';
  }

  function cardForm(id){
    const c = CONTENT.cards.find(x => x.id === id);
    if(!c) return '';
    return '<div class="edacts"><button class="btn ghost" data-back="1">رجوع</button>' +
      '<button class="btn" data-savecard="1">حفظ</button></div>' +
      '<label class="edf"><span>الاسم</span><input data-f="name" value="' + esc(c.name) + '"></label>' +
      '<label class="edf"><span>الوصف</span><input data-f="desc" value="' + esc(c.desc || '') + '"></label>' +
      '<label class="edf"><span>التأثير</span><input data-f="effect" value="' + esc(c.effect || '') + '"></label>' +
      '<label class="edf"><span>الندرة</span><select data-f="tier">' + ['common','rare','legend'].map(k => '<option' + (c.tier === k ? ' selected' : '') + '>' + k + '</option>').join('') + '</select></label>';
  }

  function monList(){
    const rows = monsters().map(m =>
      '<button class="edrow" data-mon2="' + esc(m.id) + '"><span class="en">' + esc(m.name) + '</span>' +
      '<span class="et">' + ar(m.hp) + ' سؤال · ' + ar(m.gold) + ' ذهب</span></button>').join('');
    return '<div class="ednote">' + ar(monsters().length) + ' وحش. الأرقام دي اللي بتبني المعركة.</div><div class="edlist">' + rows + '</div>';
  }

  function monForm(id){
    const m = monsters().find(x => x.id === id);
    if(!m) return '';
    return '<div class="edacts"><button class="btn ghost" data-back="1">رجوع</button>' +
      '<button class="btn" data-savemon="1">حفظ</button></div>' +
      '<label class="edf"><span>الاسم</span><input data-f="name" value="' + esc(m.name) + '"></label>' +
      '<label class="edf"><span>المدينة</span><select data-f="city">' + CITIES.map(c => '<option value="' + c.id + '"' + (m.city === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>').join('') + '</select></label>' +
      '<label class="edf"><span>المادة</span><select data-f="cat">' + ((CONTENT.curriculum.tabs) || []).map(tb => '<option value="' + tb.id + '"' + (m.cat === tb.id ? ' selected' : '') + '>' + esc(tb.name) + '</option>').join('') + '</select></label>' +
      '<label class="edf"><span>قوة الفعل (عدد الأسئلة)</span><input data-f="hp" type="number" value="' + esc(m.hp) + '"></label>' +
      '<label class="edf"><span>الغنيمة بالذهب</span><input data-f="gold" type="number" value="' + esc(m.gold) + '"></label>' +
      '<label class="edf"><span>وصفه</span><input data-f="blurb" value="' + esc(m.blurb || '') + '"></label>';
  }

  function txtList(){
    const T = TXT();
    return Object.keys(T).map(k =>
      '<label class="edf"><span>' + esc(k) + '</span><textarea data-tk="' + esc(k) + '" rows="2">' + esc(T[k]) + '</textarea></label>').join('') +
      '<button class="btn" data-savetxt="1" style="margin-top:8px">حفظ النصوص</button>';
  }

  function wireEditor(){
    const body = el('edBody');
    body.querySelectorAll('[data-doc]').forEach(b => { b.onclick = () => { edDocId = b.getAttribute('data-doc'); renderEditor(); }; });
    body.querySelectorAll('[data-card]').forEach(b => {
      b.onclick = () => { body.innerHTML = cardForm(b.getAttribute('data-card')); wireEditor(); el('edBody').dataset.cardId = b.getAttribute('data-card'); };
    });
    body.querySelectorAll('[data-mon2]').forEach(b => {
      b.onclick = () => { body.innerHTML = monForm(b.getAttribute('data-mon2')); wireEditor(); el('edBody').dataset.monId = b.getAttribute('data-mon2'); };
    });
    body.querySelectorAll('[data-back]').forEach(b => { b.onclick = () => { edDocId = null; renderEditor(); }; });
    body.querySelectorAll('[data-savedoc]').forEach(b => { b.onclick = saveDoc; });
    body.querySelectorAll('[data-delq]').forEach(b => {
      b.onclick = () => {
        const d = CONTENT.documents.find(x => x.id === edDocId);
        const i = Number(b.getAttribute('data-delq'));
        if(d && d.questions) d.questions.splice(i, 1);
        bump(); renderEditor();
      };
    });
    body.querySelectorAll('[data-addq]').forEach(b => {
      b.onclick = () => {
        const d = CONTENT.documents.find(x => x.id === edDocId);
        if(!d) return;
        d.questions = d.questions || [];
        d.questions.push({ q: 'سؤال جديد', a: ['أ', 'ب', 'ج', 'د'], c: 0, why: '', level: 'سهل' });
        bump(); renderEditor();
      };
    });
    body.querySelectorAll('[data-savecard]').forEach(b => {
      b.onclick = () => {
        const c = CONTENT.cards.find(x => x.id === el('edBody').dataset.cardId);
        if(!c) return;
        const v = (k) => { const n = el('edBody').querySelector('[data-f="' + k + '"]'); return n ? n.value.trim() : ''; };
        c.name = v('name') || c.name; c.desc = v('desc'); c.effect = v('effect'); c.tier = v('tier') || c.tier;
        bump(); toast('الكارت اتحفظ'); renderEditor();
      };
    });
    body.querySelectorAll('[data-savemon]').forEach(b => {
      b.onclick = () => {
        const m = monsters().find(x => x.id === el('edBody').dataset.monId);
        if(!m) return;
        const v = (k) => { const n = el('edBody').querySelector('[data-f="' + k + '"]'); return n ? n.value.trim() : ''; };
        m.name = v('name') || m.name; m.city = v('city'); m.cat = v('cat');
        m.hp = Number(v('hp')) || m.hp; m.gold = Number(v('gold')) || 0; m.blurb = v('blurb');
        bump(); toast('الوحش اتحفظ'); renderEditor();
      };
    });
    body.querySelectorAll('[data-savetxt]').forEach(b => {
      b.onclick = () => {
        const T = TXT();
        body.querySelectorAll('[data-tk]').forEach(n => { T[n.getAttribute('data-tk')] = n.value; });
        bump(); toast('النصوص اتحفظت');
      };
    });
  }

  /* ---------- تصدير واستيراد ---------- */
  function exportJson(){
    try{
      const blob = new Blob([JSON.stringify(CONTENT, null, 1)], {type: 'application/json'});
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'madina-content.json';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      toast('المحتوى اتصدّر');
    }catch(e){ toast('التصدير مش شغال هنا'); }
  }
  function importJson(file){
    const r = new FileReader();
    r.onload = () => {
      try{
        const o = JSON.parse(String(r.result));
        if(!o || !o.documents) throw new Error('ملف مش مفهوم');
        Object.keys(o).forEach(k => { CONTENT[k] = o[k]; });
        persist();
        toast('المحتوى اتحدّث، بنعيد التشغيل');
        setTimeout(() => location.reload(), 700);
      }catch(e){ toast('الملف مش صالح'); }
    };
    r.readAsText(file);
  }

  window.startBattle = startBattle;
  window.edOpen = function(){};

  /* ---------- تنزيل نسخة اللعبة كاملة بالمحتوى الجديد ---------- */
  /* نسخة من الصفحة بتتاخد بعد ما كل السكربتات تتحمّل (في teacher.js)،
     عشان الملف الجديد يبقى فيه كل السكربتات، ومفيهوش محتوى شاشة مفتوحة. */
  function buildGameHtml(){
    const base = window.__PRISTINE_HTML || ('<!DOCTYPE html>' + document.documentElement.outerHTML);
    let doc = null;
    try{ doc = new DOMParser().parseFromString(base, 'text/html'); }catch(e){ doc = null; }
    if(!doc || !doc.querySelector('#gameContent')) doc = document;
    const tag = doc.querySelector('#gameContent');
    if(!tag) throw new Error('مفيش بلوك محتوى');
    const payload = JSON.stringify(CONTENT).replace(/<\//g, '<\\/');
    tag.textContent = payload;
    ['menuEditor', 'menuTeacher'].forEach(id => {
      const n = doc.querySelector('#' + id);
      if(n && n.parentNode) n.parentNode.removeChild(n);
    });
    const head = doc.querySelector('head');
    if(head && !head.querySelector('#contentReset')){
      const s = doc.createElement('script');
      s.id = 'contentReset';
      s.textContent = "try{localStorage.removeItem('madina_content_v2');}catch(e){}";
      head.insertBefore(s, head.firstChild);
    }
    const root = doc.documentElement;
    return '<!DOCTYPE html>\n' + root.outerHTML;
  }

  function downloadGame(){
    try{
      const html = buildGameHtml();
      const blob = new Blob([html], {type: 'text/html;charset=utf-8'});
      const a = document.createElement('a');
      const d = new Date();
      const stamp = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      a.href = URL.createObjectURL(blob);
      a.download = 'madina-city-' + stamp + '.html';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      toast('النسخة اتنزّلت بالمحتوى الجديد');
    }catch(e){ toast('التنزيل مش شغال هنا'); }
  }
  window.buildGameHtml = buildGameHtml;
  window.downloadGame = downloadGame;

  /* ---------- التركيب ---------- */
  document.addEventListener('DOMContentLoaded', function(){
    if(el('edGame')) el('edGame').onclick = downloadGame;
    const ex = el('edExport');
    if(ex) ex.onclick = exportJson;
    const imp = el('edImport');
    if(imp) imp.onchange = (e) => { const f = e.target.files && e.target.files[0]; if(f) importJson(f); };
    const rst = el('edReset');
    if(rst) rst.onclick = () => {
      if(!confirm('نرجّع المحتوى الأصلي ونمسح تعديلاتك؟')) return;
      try{ localStorage.removeItem(KEY); }catch(e){}
      location.reload();
    };
    const mv = el('menuVer');
    if(mv) mv.textContent = t('versionLabel', mv.textContent);
    const nx = el('menuNext');
    if(nx) nx.textContent = t('nextUp', '');
    const cls = el('edClose');
    if(cls) cls.onclick = () => hide('#edSheet');
    const bcl = el('btCloseX');
    if(bcl) bcl.onclick = () => hide('#btSheet');
  });
})();



/* =====================================================================
   درجة الإتقان: لكل وثيقة رقم من ٠ لـ١٠٠، بيتحسب من الإجابات
   ===================================================================== */
(function(){
  'use strict';

  window.masteryHit = function(doc, qi, ok){
    if(!doc || !doc.id) return;
    S.ans = S.ans || {};
    const rec = S.ans[doc.id] = S.ans[doc.id] || { ok: {}, bad: {} };
    rec.ok = rec.ok || {}; rec.bad = rec.bad || {};
    if(ok){ rec.ok[qi] = 1; delete rec.bad[qi]; }
    else { rec.bad[qi] = 1; }
    const total = (doc.questions || []).length || 1;
    const okN = Object.keys(rec.ok).length;
    const badN = Object.keys(rec.bad).length;
    const m = Math.max(0, Math.min(100, Math.round(100 * (okN - 0.5 * badN) / total)));
    S.mastery = S.mastery || {};
    S.mastery[doc.id] = m;
    try{ save(); }catch(e){}
    paintMastery(doc);
  };

  function paintMastery(doc){
    const sheet = document.getElementById('docSheet');
    if(!sheet || !doc) return;
    const head = sheet.querySelector('.doc-head');
    if(!head) return;
    let tag = document.getElementById('docMastery');
    if(!tag){
      tag = document.createElement('span');
      tag.id = 'docMastery';
      tag.className = 'mtag';
      head.appendChild(tag);
    }
    const m = (S.mastery || {})[doc.id];
    tag.textContent = (typeof m === 'number') ? ('إتقان ' + ar(m) + '٪') : '';
    tag.style.display = (typeof m === 'number') ? '' : 'none';
  }

  const orig = window.openDocument;
  if(typeof orig === 'function'){
    window.openDocument = function(d){
      orig(d);
      try{ paintMastery(d); }catch(e){}
    };
  }
})();



/* =====================================================================
   وضع المعلم: كود فصل، نتايج الطلبة، أضعف الأسئلة، تصدير CSV
   البيانات محلية: الطالب بيصدّر نتيجته، والمعلم بيستوردها هنا.
   ===================================================================== */
(function(){
  'use strict';
  const CKEY = 'madina_class_v1';
  const el = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

  function cls(){
    try{ return JSON.parse(localStorage.getItem(CKEY) || '{}'); }catch(e){ return {}; }
  }
  function saveCls(o){
    try{ localStorage.setItem(CKEY, JSON.stringify(o)); return true; }catch(e){ return false; }
  }
  function ensure(){
    const c = cls();
    if(!c.code) c.code = 'MAD-' + Math.random().toString(36).slice(2, 6).toUpperCase();
    if(!c.students) c.students = [];
    saveCls(c);
    return c;
  }

  /* ---------- نتيجة الطالب ---------- */
  function studentResult(name){
    const mastery = S.mastery || {};
    const ans = S.ans || {};
    return {
      kind: 'madina-student-result', v: 1,
      code: ensure().code,
      student: name || 'طالب',
      at: new Date().toISOString(),
      stamped: Object.keys(S.stamped || {}).length,
      docs: Object.keys(mastery).length,
      mastery: mastery,
      ans: ans,
    };
  }
  function exportStudent(){
    const name = prompt('اسم الطالب في التقرير؟', 'طالب');
    if(name === null) return;
    try{
      const blob = new Blob([JSON.stringify(studentResult(name.trim() || 'طالب'))], {type: 'application/json'});
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'madina-student-' + (name.trim() || 'student') + '.json';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      toast('نتيجة الطالب اتصدّرت');
    }catch(e){ toast('التصدير مش شغال هنا'); }
  }

  /* ---------- شاشة المعلم ---------- */
  function renderTeacher(){
    const c = ensure();
    el('tCode').value = c.code;
    const st = c.students || [];
    el('tCount').textContent = ar(st.length) + ' طالب · ' + ar(Object.keys(allQuestions(st)).length) + ' سؤال متسجّل';
    el('tList').innerHTML = st.length ? st.map((s, i) => {
      const avg = avgMastery(s);
      return '<div class="edrow"><span class="en">' + esc(s.student) + '</span>' +
        '<span class="et">' + ar(s.stamped || 0) + ' وثيقة · إتقان ' + ar(avg) + '٪</span></div>';
    }).join('') : '<div class="ednote">لسه مفيش نتايج. استورد ملفات الطلبة.</div>';

    const weak = weakQuestions(st).slice(0, 10);
    el('tWeak').innerHTML = weak.length ? weak.map(w =>
      '<div class="edrow"><span class="en">' + esc(w.text) + '</span>' +
      '<span class="et">' + ar(w.bad) + ' غلط من ' + ar(w.total) + '</span></div>').join('')
      : '<div class="ednote">مفيش أسئلة متسجّلة لسه.</div>';
  }

  function avgMastery(s){
    const m = s.mastery || {};
    const vals = Object.keys(m).map(k => m[k]);
    if(!vals.length) return 0;
    return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
  }

  function allQuestions(students){
    const out = {};
    students.forEach(s => {
      const ans = s.ans || {};
      Object.keys(ans).forEach(docId => {
        const d = DOCBY[docId];
        if(!d) return;
        const rec = ans[docId] || {};
        Object.keys(rec.bad || {}).forEach(qi => {
          const key = docId + '|' + qi;
          out[key] = out[key] || { doc: docId, i: Number(qi), bad: 0, total: 0 };
          out[key].bad++;
        });
        Object.keys(rec.ok || {}).forEach(qi => {
          const key = docId + '|' + qi;
          out[key] = out[key] || { doc: docId, i: Number(qi), bad: 0, total: 0 };
          out[key].total++;
        });
      });
    });
    return out;
  }

  function weakQuestions(students){
    const all = allQuestions(students);
    return Object.keys(all).map(k => {
      const r = all[k];
      const d = DOCBY[r.doc];
      const q = d && d.questions ? d.questions[r.i] : null;
      return { text: q ? q.q : 'سؤال', bad: r.bad, total: r.bad + r.total };
    }).filter(x => x.bad > 0).sort((a, b) => b.bad - a.bad);
  }

  function importFiles(files){
    const c = ensure();
    let n = 0;
    [...files].forEach(f => {
      const r = new FileReader();
      r.onload = () => {
        try{
          const o = JSON.parse(String(r.result));
          if(!o || o.kind !== 'madina-student-result') return;
          c.students = (c.students || []).filter(x => !(x.student === o.student && x.at === o.at));
          c.students.push(o);
          saveCls(c);
          n++;
          renderTeacher();
        }catch(e){}
      };
      r.readAsText(f);
    });
    setTimeout(() => { if(n) toast('اتضاف ' + ar(n) + ' نتيجة'); }, 600);
  }

  function csv(){
    const c = ensure();
    const rows = [['student', 'doc', 'question', 'status', 'mastery']];
    (c.students || []).forEach(s => {
      const ans = s.ans || {};
      const m = s.mastery || {};
      Object.keys(ans).forEach(docId => {
        const d = DOCBY[docId];
        const rec = ans[docId] || {};
        Object.keys(rec.ok || {}).forEach(qi => {
          rows.push([s.student, d ? d.title : docId, d && d.questions && d.questions[qi] ? d.questions[qi].q : '', 'صح', m[docId] || 0]);
        });
        Object.keys(rec.bad || {}).forEach(qi => {
          rows.push([s.student, d ? d.title : docId, d && d.questions && d.questions[qi] ? d.questions[qi].q : '', 'غلط', m[docId] || 0]);
        });
      });
    });
    const text = rows.map(r => r.map(v => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\n');
    try{
      const blob = new Blob(['\ufeff' + text], {type: 'text/csv;charset=utf-8'});
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'madina-class-' + c.code + '.csv';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      toast('الملف اتصدّر');
    }catch(e){ toast('التصدير مش شغال هنا'); }
  }

  function openTeacher(){
    renderTeacher();
    show('#tSheet');
  }

  window.openTeacher = function(){};
  window.importStudentFiles = importFiles;
  window.exportStudentResult = exportStudent;

  document.addEventListener('DOMContentLoaded', function(){
    if(el('tClose')) el('tClose').onclick = () => hide('#tSheet');
    if(el('tImport')) el('tImport').onchange = (e) => { if(e.target.files && e.target.files.length) importFiles(e.target.files); };
    if(el('tCsv')) el('tCsv').onclick = csv;
    if(el('tClear')) el('tClear').onclick = () => {
      if(!confirm('نمسح نتايج الطلبة من الجهاز؟')) return;
      const c = ensure(); c.students = []; saveCls(c); renderTeacher();
    };
    if(el('tNewCode')) el('tNewCode').onclick = () => {
      const c = ensure();
      c.code = 'MAD-' + Math.random().toString(36).slice(2, 6).toUpperCase();
      saveCls(c); renderTeacher(); toast('كود الفصل بقى ' + c.code);
    };
    if(el('tStudent')) el('tStudent').onclick = exportStudent;
  });
  /* آخر سكربت في الصفحة: هنا بنحفظ نسخة نضيفة من الملف لزرار «تنزيل نسخة اللعبة» */
  try{ window.__PRISTINE_HTML = '<!DOCTYPE html>' + document.documentElement.outerHTML; }catch(e){}
})();

