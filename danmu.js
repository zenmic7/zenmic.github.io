/*! For license information please see danmu-universe.js.LICENSE.txt */
let e, t, r, n, i, o, a, s;
var l, u, c, d, h, f, p, m = {
    129: function(e, t, r) {
        var n, i, o, a, s, l, u, c, d, h, f, p, m, g, v;
        n = r(95), r(716), r(478), r(516), r(947), i = n.lib.BlockCipher, o = n.algo, a = [], s = [], l = [], u = [], c = [], d = [], h = [], f = [], p = [], m = [], function() {
            for(var e = [], t = 0; t < 256; t++)t < 128 ? e[t] = t << 1 : e[t] = t << 1 ^ 0x11b;
            for(var r = 0, n = 0, t = 0; t < 256; t++){
                var i = n ^ n << 1 ^ n << 2 ^ n << 3 ^ n << 4;
                i = i >>> 8 ^ 0xff & i ^ 0x63, a[r] = i, s[i] = r;
                var o = e[r], g = e[o], v = e[g], y = 0x101 * e[i] ^ 0x1010100 * i;
                l[r] = y << 24 | y >>> 8, u[r] = y << 16 | y >>> 16, c[r] = y << 8 | y >>> 24, d[r] = y;
                var y = 0x1010101 * v ^ 0x10001 * g ^ 0x101 * o ^ 0x1010100 * r;
                h[i] = y << 24 | y >>> 8, f[i] = y << 16 | y >>> 16, p[i] = y << 8 | y >>> 24, m[i] = y, r ? (r = o ^ e[e[e[v ^ o]]], n ^= e[e[n]]) : r = n = 1;
            }
        }(), g = [
            0x00,
            0x01,
            0x02,
            0x04,
            0x08,
            0x10,
            0x20,
            0x40,
            0x80,
            0x1b,
            0x36
        ], v = o.AES = i.extend({
            _doReset: function() {
                if (!this._nRounds || this._keyPriorReset !== this._key) {
                    for(var e, t = this._keyPriorReset = this._key, r = t.words, n = t.sigBytes / 4, i = ((this._nRounds = n + 6) + 1) * 4, o = this._keySchedule = [], s = 0; s < i; s++)s < n ? o[s] = r[s] : (e = o[s - 1], s % n ? n > 6 && s % n == 4 && (e = a[e >>> 24] << 24 | a[e >>> 16 & 0xff] << 16 | a[e >>> 8 & 0xff] << 8 | a[0xff & e]) : e = (a[(e = e << 8 | e >>> 24) >>> 24] << 24 | a[e >>> 16 & 0xff] << 16 | a[e >>> 8 & 0xff] << 8 | a[0xff & e]) ^ g[s / n | 0] << 24, o[s] = o[s - n] ^ e);
                    for(var l = this._invKeySchedule = [], u = 0; u < i; u++){
                        var s = i - u;
                        if (u % 4) var e = o[s];
                        else var e = o[s - 4];
                        u < 4 || s <= 4 ? l[u] = e : l[u] = h[a[e >>> 24]] ^ f[a[e >>> 16 & 0xff]] ^ p[a[e >>> 8 & 0xff]] ^ m[a[0xff & e]];
                    }
                }
            },
            encryptBlock: function(e, t) {
                this._doCryptBlock(e, t, this._keySchedule, l, u, c, d, a);
            },
            decryptBlock: function(e, t) {
                var r = e[t + 1];
                e[t + 1] = e[t + 3], e[t + 3] = r, this._doCryptBlock(e, t, this._invKeySchedule, h, f, p, m, s);
                var r = e[t + 1];
                e[t + 1] = e[t + 3], e[t + 3] = r;
            },
            _doCryptBlock: function(e, t, r, n, i, o, a, s) {
                for(var l = this._nRounds, u = e[t] ^ r[0], c = e[t + 1] ^ r[1], d = e[t + 2] ^ r[2], h = e[t + 3] ^ r[3], f = 4, p = 1; p < l; p++){
                    var m = n[u >>> 24] ^ i[c >>> 16 & 0xff] ^ o[d >>> 8 & 0xff] ^ a[0xff & h] ^ r[f++], g = n[c >>> 24] ^ i[d >>> 16 & 0xff] ^ o[h >>> 8 & 0xff] ^ a[0xff & u] ^ r[f++], v = n[d >>> 24] ^ i[h >>> 16 & 0xff] ^ o[u >>> 8 & 0xff] ^ a[0xff & c] ^ r[f++], y = n[h >>> 24] ^ i[u >>> 16 & 0xff] ^ o[c >>> 8 & 0xff] ^ a[0xff & d] ^ r[f++];
                    u = m, c = g, d = v, h = y;
                }
                var m = (s[u >>> 24] << 24 | s[c >>> 16 & 0xff] << 16 | s[d >>> 8 & 0xff] << 8 | s[0xff & h]) ^ r[f++], g = (s[c >>> 24] << 24 | s[d >>> 16 & 0xff] << 16 | s[h >>> 8 & 0xff] << 8 | s[0xff & u]) ^ r[f++], v = (s[d >>> 24] << 24 | s[h >>> 16 & 0xff] << 16 | s[u >>> 8 & 0xff] << 8 | s[0xff & c]) ^ r[f++], y = (s[h >>> 24] << 24 | s[u >>> 16 & 0xff] << 16 | s[c >>> 8 & 0xff] << 8 | s[0xff & d]) ^ r[f++];
                e[t] = m, e[t + 1] = g, e[t + 2] = v, e[t + 3] = y;
            },
            keySize: 8
        }), n.AES = i._createHelper(v), e.exports = n.AES;
    },
    947: function(e, t, r) {
        var n, i, o, a, s, l, u, c, d, h, f, p, m, g, v, y, b, w;
        n = r(95), r(516), e.exports = void (n.lib.Cipher || (o = (i = n.lib).Base, a = i.WordArray, s = i.BufferedBlockAlgorithm, (l = n.enc).Utf8, u = l.Base64, c = n.algo.EvpKDF, d = i.Cipher = s.extend({
            cfg: o.extend(),
            createEncryptor: function(e, t) {
                return this.create(this._ENC_XFORM_MODE, e, t);
            },
            createDecryptor: function(e, t) {
                return this.create(this._DEC_XFORM_MODE, e, t);
            },
            init: function(e, t, r) {
                this.cfg = this.cfg.extend(r), this._xformMode = e, this._key = t, this.reset();
            },
            reset: function() {
                s.reset.call(this), this._doReset();
            },
            process: function(e) {
                return this._append(e), this._process();
            },
            finalize: function(e) {
                return e && this._append(e), this._doFinalize();
            },
            keySize: 4,
            ivSize: 4,
            _ENC_XFORM_MODE: 1,
            _DEC_XFORM_MODE: 2,
            _createHelper: function() {
                function e(e) {
                    return 'string' == typeof e ? w : y;
                }
                return function(t) {
                    return {
                        encrypt: function(r, n, i) {
                            return e(n).encrypt(t, r, n, i);
                        },
                        decrypt: function(r, n, i) {
                            return e(n).decrypt(t, r, n, i);
                        }
                    };
                };
            }()
        }), i.StreamCipher = d.extend({
            _doFinalize: function() {
                return this._process(!0);
            },
            blockSize: 1
        }), h = n.mode = {}, f = i.BlockCipherMode = o.extend({
            createEncryptor: function(e, t) {
                return this.Encryptor.create(e, t);
            },
            createDecryptor: function(e, t) {
                return this.Decryptor.create(e, t);
            },
            init: function(e, t) {
                this._cipher = e, this._iv = t;
            }
        }), p = h.CBC = function() {
            var e = f.extend();
            function t(e, t, r) {
                var n, i = this._iv;
                i ? (n = i, this._iv = void 0) : n = this._prevBlock;
                for(var o = 0; o < r; o++)e[t + o] ^= n[o];
            }
            return e.Encryptor = e.extend({
                processBlock: function(e, r) {
                    var n = this._cipher, i = n.blockSize;
                    t.call(this, e, r, i), n.encryptBlock(e, r), this._prevBlock = e.slice(r, r + i);
                }
            }), e.Decryptor = e.extend({
                processBlock: function(e, r) {
                    var n = this._cipher, i = n.blockSize, o = e.slice(r, r + i);
                    n.decryptBlock(e, r), t.call(this, e, r, i), this._prevBlock = o;
                }
            }), e;
        }(), m = (n.pad = {}).Pkcs7 = {
            pad: function(e, t) {
                for(var r = 4 * t, n = r - e.sigBytes % r, i = n << 24 | n << 16 | n << 8 | n, o = [], s = 0; s < n; s += 4)o.push(i);
                var l = a.create(o, n);
                e.concat(l);
            },
            unpad: function(e) {
                var t = 0xff & e.words[e.sigBytes - 1 >>> 2];
                e.sigBytes -= t;
            }
        }, i.BlockCipher = d.extend({
            cfg: d.cfg.extend({
                mode: p,
                padding: m
            }),
            reset: function() {
                d.reset.call(this);
                var e, t = this.cfg, r = t.iv, n = t.mode;
                this._xformMode == this._ENC_XFORM_MODE ? e = n.createEncryptor : (e = n.createDecryptor, this._minBufferSize = 1), this._mode && this._mode.__creator == e ? this._mode.init(this, r && r.words) : (this._mode = e.call(n, this, r && r.words), this._mode.__creator = e);
            },
            _doProcessBlock: function(e, t) {
                this._mode.processBlock(e, t);
            },
            _doFinalize: function() {
                var e, t = this.cfg.padding;
                return this._xformMode == this._ENC_XFORM_MODE ? (t.pad(this._data, this.blockSize), e = this._process(!0)) : (e = this._process(!0), t.unpad(e)), e;
            },
            blockSize: 4
        }), g = i.CipherParams = o.extend({
            init: function(e) {
                this.mixIn(e);
            },
            toString: function(e) {
                return (e || this.formatter).stringify(this);
            }
        }), v = (n.format = {}).OpenSSL = {
            stringify: function(e) {
                var t = e.ciphertext, r = e.salt;
                return (r ? a.create([
                    0x53616c74,
                    0x65645f5f
                ]).concat(r).concat(t) : t).toString(u);
            },
            parse: function(e) {
                var t, r = u.parse(e), n = r.words;
                return 0x53616c74 == n[0] && 0x65645f5f == n[1] && (t = a.create(n.slice(2, 4)), n.splice(0, 4), r.sigBytes -= 16), g.create({
                    ciphertext: r,
                    salt: t
                });
            }
        }, y = i.SerializableCipher = o.extend({
            cfg: o.extend({
                format: v
            }),
            encrypt: function(e, t, r, n) {
                n = this.cfg.extend(n);
                var i = e.createEncryptor(r, n), o = i.finalize(t), a = i.cfg;
                return g.create({
                    ciphertext: o,
                    key: r,
                    iv: a.iv,
                    algorithm: e,
                    mode: a.mode,
                    padding: a.padding,
                    blockSize: e.blockSize,
                    formatter: n.format
                });
            },
            decrypt: function(e, t, r, n) {
                return n = this.cfg.extend(n), t = this._parse(t, n.format), e.createDecryptor(r, n).finalize(t.ciphertext);
            },
            _parse: function(e, t) {
                return 'string' == typeof e ? t.parse(e, this) : e;
            }
        }), b = (n.kdf = {}).OpenSSL = {
            execute: function(e, t, r, n, i) {
                if (n || (n = a.random(8)), i) var o = c.create({
                    keySize: t + r,
                    hasher: i
                }).compute(e, n);
                else var o = c.create({
                    keySize: t + r
                }).compute(e, n);
                var s = a.create(o.words.slice(t), 4 * r);
                return o.sigBytes = 4 * t, g.create({
                    key: o,
                    iv: s,
                    salt: n
                });
            }
        }, w = i.PasswordBasedCipher = y.extend({
            cfg: y.cfg.extend({
                kdf: b
            }),
            encrypt: function(e, t, r, n) {
                var i = (n = this.cfg.extend(n)).kdf.execute(r, e.keySize, e.ivSize, n.salt, n.hasher);
                n.iv = i.iv;
                var o = y.encrypt.call(this, e, t, i.key, n);
                return o.mixIn(i), o;
            },
            decrypt: function(e, t, r, n) {
                n = this.cfg.extend(n), t = this._parse(t, n.format);
                var i = n.kdf.execute(r, e.keySize, e.ivSize, t.salt, n.hasher);
                return n.iv = i.iv, y.decrypt.call(this, e, t, i.key, n);
            }
        })));
    },
    95: function(e, t, r) {
        var n;
        e.exports = n || function(e, t) {
            if ('undefined' != typeof window && window.crypto && (n = window.crypto), 'undefined' != typeof self && self.crypto && (n = self.crypto), 'undefined' != typeof globalThis && globalThis.crypto && (n = globalThis.crypto), !n && 'undefined' != typeof window && window.msCrypto && (n = window.msCrypto), !n && void 0 !== r.g && r.g.crypto && (n = r.g.crypto), !n) try {
                n = r(488);
            } catch (e) {}
            var n, i = function() {
                if (n) {
                    if ('function' == typeof n.getRandomValues) try {
                        return n.getRandomValues(new Uint32Array(1))[0];
                    } catch (e) {}
                    if ('function' == typeof n.randomBytes) try {
                        return n.randomBytes(4).readInt32LE();
                    } catch (e) {}
                }
                throw Error('Native crypto module could not be used to get secure random number.');
            }, o = Object.create || function() {
                function e() {}
                return function(t) {
                    var r;
                    return e.prototype = t, r = new e(), e.prototype = null, r;
                };
            }(), a = {}, s = a.lib = {}, l = s.Base = {
                extend: function(e) {
                    var t = o(this);
                    return e && t.mixIn(e), t.hasOwnProperty('init') && this.init !== t.init || (t.init = function() {
                        t.$super.init.apply(this, arguments);
                    }), t.init.prototype = t, t.$super = this, t;
                },
                create: function() {
                    var e = this.extend();
                    return e.init.apply(e, arguments), e;
                },
                init: function() {},
                mixIn: function(e) {
                    for(var t in e)e.hasOwnProperty(t) && (this[t] = e[t]);
                    e.hasOwnProperty('toString') && (this.toString = e.toString);
                },
                clone: function() {
                    return this.init.prototype.extend(this);
                }
            }, u = s.WordArray = l.extend({
                init: function(e, r) {
                    e = this.words = e || [], t != r ? this.sigBytes = r : this.sigBytes = 4 * e.length;
                },
                toString: function(e) {
                    return (e || d).stringify(this);
                },
                concat: function(e) {
                    var t = this.words, r = e.words, n = this.sigBytes, i = e.sigBytes;
                    if (this.clamp(), n % 4) for(var o = 0; o < i; o++){
                        var a = r[o >>> 2] >>> 24 - o % 4 * 8 & 0xff;
                        t[n + o >>> 2] |= a << 24 - (n + o) % 4 * 8;
                    }
                    else for(var s = 0; s < i; s += 4)t[n + s >>> 2] = r[s >>> 2];
                    return this.sigBytes += i, this;
                },
                clamp: function() {
                    var t = this.words, r = this.sigBytes;
                    t[r >>> 2] &= 0xffffffff << 32 - r % 4 * 8, t.length = e.ceil(r / 4);
                },
                clone: function() {
                    var e = l.clone.call(this);
                    return e.words = this.words.slice(0), e;
                },
                random: function(e) {
                    for(var t = [], r = 0; r < e; r += 4)t.push(i());
                    return new u.init(t, e);
                }
            }), c = a.enc = {}, d = c.Hex = {
                stringify: function(e) {
                    for(var t = e.words, r = e.sigBytes, n = [], i = 0; i < r; i++){
                        var o = t[i >>> 2] >>> 24 - i % 4 * 8 & 0xff;
                        n.push((o >>> 4).toString(16)), n.push((0x0f & o).toString(16));
                    }
                    return n.join('');
                },
                parse: function(e) {
                    for(var t = e.length, r = [], n = 0; n < t; n += 2)r[n >>> 3] |= parseInt(e.substr(n, 2), 16) << 24 - n % 8 * 4;
                    return new u.init(r, t / 2);
                }
            }, h = c.Latin1 = {
                stringify: function(e) {
                    for(var t = e.words, r = e.sigBytes, n = [], i = 0; i < r; i++){
                        var o = t[i >>> 2] >>> 24 - i % 4 * 8 & 0xff;
                        n.push(String.fromCharCode(o));
                    }
                    return n.join('');
                },
                parse: function(e) {
                    for(var t = e.length, r = [], n = 0; n < t; n++)r[n >>> 2] |= (0xff & e.charCodeAt(n)) << 24 - n % 4 * 8;
                    return new u.init(r, t);
                }
            }, f = c.Utf8 = {
                stringify: function(e) {
                    try {
                        return decodeURIComponent(escape(h.stringify(e)));
                    } catch (e) {
                        throw Error('Malformed UTF-8 data');
                    }
                },
                parse: function(e) {
                    return h.parse(unescape(encodeURIComponent(e)));
                }
            }, p = s.BufferedBlockAlgorithm = l.extend({
                reset: function() {
                    this._data = new u.init(), this._nDataBytes = 0;
                },
                _append: function(e) {
                    'string' == typeof e && (e = f.parse(e)), this._data.concat(e), this._nDataBytes += e.sigBytes;
                },
                _process: function(t) {
                    var r, n = this._data, i = n.words, o = n.sigBytes, a = this.blockSize, s = o / (4 * a), l = (s = t ? e.ceil(s) : e.max((0 | s) - this._minBufferSize, 0)) * a, c = e.min(4 * l, o);
                    if (l) {
                        for(var d = 0; d < l; d += a)this._doProcessBlock(i, d);
                        r = i.splice(0, l), n.sigBytes -= c;
                    }
                    return new u.init(r, c);
                },
                clone: function() {
                    var e = l.clone.call(this);
                    return e._data = this._data.clone(), e;
                },
                _minBufferSize: 0
            });
            s.Hasher = p.extend({
                cfg: l.extend(),
                init: function(e) {
                    this.cfg = this.cfg.extend(e), this.reset();
                },
                reset: function() {
                    p.reset.call(this), this._doReset();
                },
                update: function(e) {
                    return this._append(e), this._process(), this;
                },
                finalize: function(e) {
                    return e && this._append(e), this._doFinalize();
                },
                blockSize: 16,
                _createHelper: function(e) {
                    return function(t, r) {
                        return new e.init(r).finalize(t);
                    };
                },
                _createHmacHelper: function(e) {
                    return function(t, r) {
                        return new m.HMAC.init(e, r).finalize(t);
                    };
                }
            });
            var m = a.algo = {};
            return a;
        }(Math);
    },
    716: function(e, t, r) {
        var n, i;
        i = (n = r(95)).lib.WordArray, n.enc.Base64 = {
            stringify: function(e) {
                var t = e.words, r = e.sigBytes, n = this._map;
                e.clamp();
                for(var i = [], o = 0; o < r; o += 3)for(var a = (t[o >>> 2] >>> 24 - o % 4 * 8 & 0xff) << 16 | (t[o + 1 >>> 2] >>> 24 - (o + 1) % 4 * 8 & 0xff) << 8 | t[o + 2 >>> 2] >>> 24 - (o + 2) % 4 * 8 & 0xff, s = 0; s < 4 && o + 0.75 * s < r; s++)i.push(n.charAt(a >>> 6 * (3 - s) & 0x3f));
                var l = n.charAt(64);
                if (l) for(; i.length % 4;)i.push(l);
                return i.join('');
            },
            parse: function(e) {
                var t = e.length, r = this._map, n = this._reverseMap;
                if (!n) {
                    n = this._reverseMap = [];
                    for(var o = 0; o < r.length; o++)n[r.charCodeAt(o)] = o;
                }
                var a = r.charAt(64);
                if (a) {
                    var s = e.indexOf(a);
                    -1 !== s && (t = s);
                }
                for(var l = e, u = t, c = n, d = [], h = 0, f = 0; f < u; f++)if (f % 4) {
                    var p = c[l.charCodeAt(f - 1)] << f % 4 * 2 | c[l.charCodeAt(f)] >>> 6 - f % 4 * 2;
                    d[h >>> 2] |= p << 24 - h % 4 * 8, h++;
                }
                return i.create(d, h);
            },
            _map: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/='
        }, e.exports = n.enc.Base64;
    },
    60: function(e, t, r) {
        e.exports = r(95).enc.Utf8;
    },
    516: function(e, t, r) {
        var n, i, o, a, s, l, u;
        n = r(95), r(825), r(979), o = (i = n.lib).Base, a = i.WordArray, l = (s = n.algo).MD5, u = s.EvpKDF = o.extend({
            cfg: o.extend({
                keySize: 4,
                hasher: l,
                iterations: 1
            }),
            init: function(e) {
                this.cfg = this.cfg.extend(e);
            },
            compute: function(e, t) {
                for(var r, n = this.cfg, i = n.hasher.create(), o = a.create(), s = o.words, l = n.keySize, u = n.iterations; s.length < l;){
                    r && i.update(r), r = i.update(e).finalize(t), i.reset();
                    for(var c = 1; c < u; c++)r = i.finalize(r), i.reset();
                    o.concat(r);
                }
                return o.sigBytes = 4 * l, o;
            }
        }), n.EvpKDF = function(e, t, r) {
            return u.create(r).compute(e, t);
        }, e.exports = n.EvpKDF;
    },
    939: function(e, t, r) {
        var n;
        n = r(95), r(331), r(979), e.exports = n.HmacSHA256;
    },
    979: function(e, t, r) {
        var n, i, o;
        e.exports = void (i = (n = r(95)).lib.Base, o = n.enc.Utf8, n.algo.HMAC = i.extend({
            init: function(e, t) {
                e = this._hasher = new e.init(), 'string' == typeof t && (t = o.parse(t));
                var r = e.blockSize, n = 4 * r;
                t.sigBytes > n && (t = e.finalize(t)), t.clamp();
                for(var i = this._oKey = t.clone(), a = this._iKey = t.clone(), s = i.words, l = a.words, u = 0; u < r; u++)s[u] ^= 0x5c5c5c5c, l[u] ^= 0x36363636;
                i.sigBytes = a.sigBytes = n, this.reset();
            },
            reset: function() {
                var e = this._hasher;
                e.reset(), e.update(this._iKey);
            },
            update: function(e) {
                return this._hasher.update(e), this;
            },
            finalize: function(e) {
                var t = this._hasher, r = t.finalize(e);
                return t.reset(), t.finalize(this._oKey.clone().concat(r));
            }
        }));
    },
    478: function(e, t, r) {
        var n;
        n = r(95), function(e) {
            for(var t = n.lib, r = t.WordArray, i = t.Hasher, o = n.algo, a = [], s = 0; s < 64; s++)a[s] = 0x100000000 * e.abs(e.sin(s + 1)) | 0;
            var l = o.MD5 = i.extend({
                _doReset: function() {
                    this._hash = new r.init([
                        0x67452301,
                        0xefcdab89,
                        0x98badcfe,
                        0x10325476
                    ]);
                },
                _doProcessBlock: function(e, t) {
                    for(var r = 0; r < 16; r++){
                        var n = t + r, i = e[n];
                        e[n] = (i << 8 | i >>> 24) & 0x00ff00ff | (i << 24 | i >>> 8) & 0xff00ff00;
                    }
                    var o = this._hash.words, s = e[t + 0], l = e[t + 1], f = e[t + 2], p = e[t + 3], m = e[t + 4], g = e[t + 5], v = e[t + 6], y = e[t + 7], b = e[t + 8], w = e[t + 9], _ = e[t + 10], x = e[t + 11], O = e[t + 12], k = e[t + 13], S = e[t + 14], P = e[t + 15], I = o[0], E = o[1], z = o[2], N = o[3];
                    I = u(I, E, z, N, s, 7, a[0]), N = u(N, I, E, z, l, 12, a[1]), z = u(z, N, I, E, f, 17, a[2]), E = u(E, z, N, I, p, 22, a[3]), I = u(I, E, z, N, m, 7, a[4]), N = u(N, I, E, z, g, 12, a[5]), z = u(z, N, I, E, v, 17, a[6]), E = u(E, z, N, I, y, 22, a[7]), I = u(I, E, z, N, b, 7, a[8]), N = u(N, I, E, z, w, 12, a[9]), z = u(z, N, I, E, _, 17, a[10]), E = u(E, z, N, I, x, 22, a[11]), I = u(I, E, z, N, O, 7, a[12]), N = u(N, I, E, z, k, 12, a[13]), z = u(z, N, I, E, S, 17, a[14]), E = u(E, z, N, I, P, 22, a[15]), I = c(I, E, z, N, l, 5, a[16]), N = c(N, I, E, z, v, 9, a[17]), z = c(z, N, I, E, x, 14, a[18]), E = c(E, z, N, I, s, 20, a[19]), I = c(I, E, z, N, g, 5, a[20]), N = c(N, I, E, z, _, 9, a[21]), z = c(z, N, I, E, P, 14, a[22]), E = c(E, z, N, I, m, 20, a[23]), I = c(I, E, z, N, w, 5, a[24]), N = c(N, I, E, z, S, 9, a[25]), z = c(z, N, I, E, p, 14, a[26]), E = c(E, z, N, I, b, 20, a[27]), I = c(I, E, z, N, k, 5, a[28]), N = c(N, I, E, z, f, 9, a[29]), z = c(z, N, I, E, y, 14, a[30]), E = c(E, z, N, I, O, 20, a[31]), I = d(I, E, z, N, g, 4, a[32]), N = d(N, I, E, z, b, 11, a[33]), z = d(z, N, I, E, x, 16, a[34]), E = d(E, z, N, I, S, 23, a[35]), I = d(I, E, z, N, l, 4, a[36]), N = d(N, I, E, z, m, 11, a[37]), z = d(z, N, I, E, y, 16, a[38]), E = d(E, z, N, I, _, 23, a[39]), I = d(I, E, z, N, k, 4, a[40]), N = d(N, I, E, z, s, 11, a[41]), z = d(z, N, I, E, p, 16, a[42]), E = d(E, z, N, I, v, 23, a[43]), I = d(I, E, z, N, w, 4, a[44]), N = d(N, I, E, z, O, 11, a[45]), z = d(z, N, I, E, P, 16, a[46]), E = d(E, z, N, I, f, 23, a[47]), I = h(I, E, z, N, s, 6, a[48]), N = h(N, I, E, z, y, 10, a[49]), z = h(z, N, I, E, S, 15, a[50]), E = h(E, z, N, I, g, 21, a[51]), I = h(I, E, z, N, O, 6, a[52]), N = h(N, I, E, z, p, 10, a[53]), z = h(z, N, I, E, _, 15, a[54]), E = h(E, z, N, I, l, 21, a[55]), I = h(I, E, z, N, b, 6, a[56]), N = h(N, I, E, z, P, 10, a[57]), z = h(z, N, I, E, v, 15, a[58]), E = h(E, z, N, I, k, 21, a[59]), I = h(I, E, z, N, m, 6, a[60]), N = h(N, I, E, z, x, 10, a[61]), z = h(z, N, I, E, f, 15, a[62]), E = h(E, z, N, I, w, 21, a[63]), o[0] = o[0] + I | 0, o[1] = o[1] + E | 0, o[2] = o[2] + z | 0, o[3] = o[3] + N | 0;
                },
                _doFinalize: function() {
                    var t = this._data, r = t.words, n = 8 * this._nDataBytes, i = 8 * t.sigBytes;
                    r[i >>> 5] |= 0x80 << 24 - i % 32;
                    var o = e.floor(n / 0x100000000);
                    r[(i + 64 >>> 9 << 4) + 15] = (o << 8 | o >>> 24) & 0x00ff00ff | (o << 24 | o >>> 8) & 0xff00ff00, r[(i + 64 >>> 9 << 4) + 14] = (n << 8 | n >>> 24) & 0x00ff00ff | (n << 24 | n >>> 8) & 0xff00ff00, t.sigBytes = (r.length + 1) * 4, this._process();
                    for(var a = this._hash, s = a.words, l = 0; l < 4; l++){
                        var u = s[l];
                        s[l] = (u << 8 | u >>> 24) & 0x00ff00ff | (u << 24 | u >>> 8) & 0xff00ff00;
                    }
                    return a;
                },
                clone: function() {
                    var e = i.clone.call(this);
                    return e._hash = this._hash.clone(), e;
                }
            });
            function u(e, t, r, n, i, o, a) {
                var s = e + (t & r | ~t & n) + i + a;
                return (s << o | s >>> 32 - o) + t;
            }
            function c(e, t, r, n, i, o, a) {
                var s = e + (t & n | r & ~n) + i + a;
                return (s << o | s >>> 32 - o) + t;
            }
            function d(e, t, r, n, i, o, a) {
                var s = e + (t ^ r ^ n) + i + a;
                return (s << o | s >>> 32 - o) + t;
            }
            function h(e, t, r, n, i, o, a) {
                var s = e + (r ^ (t | ~n)) + i + a;
                return (s << o | s >>> 32 - o) + t;
            }
            n.MD5 = i._createHelper(l), n.HmacMD5 = i._createHmacHelper(l);
        }(Math), e.exports = n.MD5;
    },
    760: function(e, t, r) {
        var n, i;
        n = r(95), r(947), n.mode.ECB = ((i = n.lib.BlockCipherMode.extend()).Encryptor = i.extend({
            processBlock: function(e, t) {
                this._cipher.encryptBlock(e, t);
            }
        }), i.Decryptor = i.extend({
            processBlock: function(e, t) {
                this._cipher.decryptBlock(e, t);
            }
        }), i), e.exports = n.mode.ECB;
    },
    186: function(e, t, r) {
        var n;
        n = r(95), r(947), e.exports = n.pad.Pkcs7;
    },
    825: function(e, t, r) {
        var n, i, o, a, s, l, u;
        o = (i = (n = r(95)).lib).WordArray, a = i.Hasher, s = n.algo, l = [], u = s.SHA1 = a.extend({
            _doReset: function() {
                this._hash = new o.init([
                    0x67452301,
                    0xefcdab89,
                    0x98badcfe,
                    0x10325476,
                    0xc3d2e1f0
                ]);
            },
            _doProcessBlock: function(e, t) {
                for(var r = this._hash.words, n = r[0], i = r[1], o = r[2], a = r[3], s = r[4], u = 0; u < 80; u++){
                    if (u < 16) l[u] = 0 | e[t + u];
                    else {
                        var c = l[u - 3] ^ l[u - 8] ^ l[u - 14] ^ l[u - 16];
                        l[u] = c << 1 | c >>> 31;
                    }
                    var d = (n << 5 | n >>> 27) + s + l[u];
                    u < 20 ? d += (i & o | ~i & a) + 0x5a827999 : u < 40 ? d += (i ^ o ^ a) + 0x6ed9eba1 : u < 60 ? d += (i & o | i & a | o & a) - 0x70e44324 : d += (i ^ o ^ a) - 0x359d3e2a, s = a, a = o, o = i << 30 | i >>> 2, i = n, n = d;
                }
                r[0] = r[0] + n | 0, r[1] = r[1] + i | 0, r[2] = r[2] + o | 0, r[3] = r[3] + a | 0, r[4] = r[4] + s | 0;
            },
            _doFinalize: function() {
                var e = this._data, t = e.words, r = 8 * this._nDataBytes, n = 8 * e.sigBytes;
                return t[n >>> 5] |= 0x80 << 24 - n % 32, t[(n + 64 >>> 9 << 4) + 14] = Math.floor(r / 0x100000000), t[(n + 64 >>> 9 << 4) + 15] = r, e.sigBytes = 4 * t.length, this._process(), this._hash;
            },
            clone: function() {
                var e = a.clone.call(this);
                return e._hash = this._hash.clone(), e;
            }
        }), n.SHA1 = a._createHelper(u), n.HmacSHA1 = a._createHmacHelper(u), e.exports = n.SHA1;
    },
    331: function(e, t, r) {
        var n;
        n = r(95), function(e) {
            var t = n.lib, r = t.WordArray, i = t.Hasher, o = n.algo, a = [], s = [];
            function l(e) {
                return (e - (0 | e)) * 0x100000000 | 0;
            }
            for(var u = 2, c = 0; c < 64;)(function(t) {
                for(var r = e.sqrt(t), n = 2; n <= r; n++)if (!(t % n)) return !1;
                return !0;
            })(u) && (c < 8 && (a[c] = l(e.pow(u, 0.5))), s[c] = l(e.pow(u, 1 / 3)), c++), u++;
            var d = [], h = o.SHA256 = i.extend({
                _doReset: function() {
                    this._hash = new r.init(a.slice(0));
                },
                _doProcessBlock: function(e, t) {
                    for(var r = this._hash.words, n = r[0], i = r[1], o = r[2], a = r[3], l = r[4], u = r[5], c = r[6], h = r[7], f = 0; f < 64; f++){
                        if (f < 16) d[f] = 0 | e[t + f];
                        else {
                            var p = d[f - 15], m = (p << 25 | p >>> 7) ^ (p << 14 | p >>> 18) ^ p >>> 3, g = d[f - 2], v = (g << 15 | g >>> 17) ^ (g << 13 | g >>> 19) ^ g >>> 10;
                            d[f] = m + d[f - 7] + v + d[f - 16];
                        }
                        var y = l & u ^ ~l & c, b = n & i ^ n & o ^ i & o, w = (n << 30 | n >>> 2) ^ (n << 19 | n >>> 13) ^ (n << 10 | n >>> 22), _ = h + ((l << 26 | l >>> 6) ^ (l << 21 | l >>> 11) ^ (l << 7 | l >>> 25)) + y + s[f] + d[f], x = w + b;
                        h = c, c = u, u = l, l = a + _ | 0, a = o, o = i, i = n, n = _ + x | 0;
                    }
                    r[0] = r[0] + n | 0, r[1] = r[1] + i | 0, r[2] = r[2] + o | 0, r[3] = r[3] + a | 0, r[4] = r[4] + l | 0, r[5] = r[5] + u | 0, r[6] = r[6] + c | 0, r[7] = r[7] + h | 0;
                },
                _doFinalize: function() {
                    var t = this._data, r = t.words, n = 8 * this._nDataBytes, i = 8 * t.sigBytes;
                    return r[i >>> 5] |= 0x80 << 24 - i % 32, r[(i + 64 >>> 9 << 4) + 14] = e.floor(n / 0x100000000), r[(i + 64 >>> 9 << 4) + 15] = n, t.sigBytes = 4 * r.length, this._process(), this._hash;
                },
                clone: function() {
                    var e = i.clone.call(this);
                    return e._hash = this._hash.clone(), e;
                }
            });
            n.SHA256 = i._createHelper(h), n.HmacSHA256 = i._createHmacHelper(h);
        }(Math), e.exports = n.SHA256;
    },
    682: function(e, t) {
        var r, n = Object.prototype.hasOwnProperty;
        function i(e) {
            try {
                return decodeURIComponent(e.replace(/\+/g, ' '));
            } catch (e) {
                return null;
            }
        }
        function o(e) {
            try {
                return encodeURIComponent(e);
            } catch (e) {
                return null;
            }
        }
        t.stringify = function(e, t) {
            var i, a, s = [];
            for(a in 'string' != typeof (t = t || '') && (t = '?'), e)if (n.call(e, a)) {
                if (!(i = e[a]) && (null === i || i === r || isNaN(i)) && (i = ''), a = o(a), i = o(i), null === a || null === i) continue;
                s.push(a + '=' + i);
            }
            return s.length ? t + s.join('&') : '';
        }, t.parse = function(e) {
            for(var t, r = /([^=?#&]+)=?([^&]*)/g, n = {}; t = r.exec(e);){
                var o = i(t[1]), a = i(t[2]);
                null === o || null === a || o in n || (n[o] = a);
            }
            return n;
        };
    },
    995: function(e) {
        e.exports = function(e, t) {
            if (t = t.split(':')[0], !(e *= 1)) return !1;
            switch(t){
                case 'http':
                case 'ws':
                    return 80 !== e;
                case 'https':
                case 'wss':
                    return 443 !== e;
                case 'ftp':
                    return 21 !== e;
                case 'gopher':
                    return 70 !== e;
                case 'file':
                    return !1;
            }
            return 0 !== e;
        };
    },
    337: function(e, t, r) {
        var n = r(995), i = r(682), o = /^[\x00-\x20\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000\ufeff]+/, a = /[\n\r\t]/g, s = /^[A-Za-z][A-Za-z0-9+-.]*:\/\//, l = /:\d+$/, u = /^([a-z][a-z0-9.+-]*:)?(\/\/)?([\\/]+)?([\S\s]*)/i, c = /^[a-zA-Z]:/;
        function d(e) {
            return (e || '').toString().replace(o, '');
        }
        var h = [
            [
                '#',
                'hash'
            ],
            [
                '?',
                'query'
            ],
            function(e, t) {
                return m(t.protocol) ? e.replace(/\\/g, '/') : e;
            },
            [
                '/',
                'pathname'
            ],
            [
                '@',
                'auth',
                1
            ],
            [
                NaN,
                'host',
                void 0,
                1,
                1
            ],
            [
                /:(\d*)$/,
                'port',
                void 0,
                1
            ],
            [
                NaN,
                'hostname',
                void 0,
                1,
                1
            ]
        ], f = {
            hash: 1,
            query: 1
        };
        function p(e) {
            var t, n = ('undefined' != typeof window ? window : void 0 !== r.g ? r.g : 'undefined' != typeof self ? self : {}).location || {}, i = {}, o = typeof (e = e || n);
            if ('blob:' === e.protocol) i = new v(unescape(e.pathname), {});
            else if ('string' === o) for(t in i = new v(e, {}), f)delete i[t];
            else if ('object' === o) {
                for(t in e)t in f || (i[t] = e[t]);
                void 0 === i.slashes && (i.slashes = s.test(e.href));
            }
            return i;
        }
        function m(e) {
            return 'file:' === e || 'ftp:' === e || 'http:' === e || 'https:' === e || 'ws:' === e || 'wss:' === e;
        }
        function g(e, t) {
            e = (e = d(e)).replace(a, ''), t = t || {};
            var r, n = u.exec(e), i = n[1] ? n[1].toLowerCase() : '', o = !!n[2], s = !!n[3], l = 0;
            return o ? s ? (r = n[2] + n[3] + n[4], l = n[2].length + n[3].length) : (r = n[2] + n[4], l = n[2].length) : s ? (r = n[3] + n[4], l = n[3].length) : r = n[4], 'file:' === i ? l >= 2 && (r = r.slice(2)) : m(i) ? r = n[4] : i ? o && (r = r.slice(2)) : l >= 2 && m(t.protocol) && (r = n[4]), {
                protocol: i,
                slashes: o || m(i),
                slashesCount: l,
                rest: r
            };
        }
        function v(e, t, r) {
            if (e = (e = d(e)).replace(a, ''), !(this instanceof v)) return new v(e, t, r);
            var o, s, l, u, f, y, b = h.slice(), w = typeof t, _ = 0;
            for('object' !== w && 'string' !== w && (r = t, t = null), r && 'function' != typeof r && (r = i.parse), o = !(s = g(e || '', t = p(t))).protocol && !s.slashes, this.slashes = s.slashes || o && t.slashes, this.protocol = s.protocol || t.protocol || '', e = s.rest, ('file:' === s.protocol && (2 !== s.slashesCount || c.test(e)) || !s.slashes && (s.protocol || s.slashesCount < 2 || !m(this.protocol))) && (b[3] = [
                /(.*)/,
                'pathname'
            ]); _ < b.length; _++){
                if ('function' == typeof (u = b[_])) {
                    e = u(e, this);
                    continue;
                }
                l = u[0], y = u[1], l != l ? this[y] = e : 'string' == typeof l ? ~(f = '@' === l ? e.lastIndexOf(l) : e.indexOf(l)) && ('number' == typeof u[2] ? (this[y] = e.slice(0, f), e = e.slice(f + u[2])) : (this[y] = e.slice(f), e = e.slice(0, f))) : (f = l.exec(e)) && (this[y] = f[1], e = e.slice(0, f.index)), this[y] = this[y] || o && u[3] && t[y] || '', u[4] && (this[y] = this[y].toLowerCase());
            }
            r && (this.query = r(this.query)), o && t.slashes && '/' !== this.pathname.charAt(0) && ('' !== this.pathname || '' !== t.pathname) && (this.pathname = function(e, t) {
                if ('' === e) return t;
                for(var r = (t || '/').split('/').slice(0, -1).concat(e.split('/')), n = r.length, i = r[n - 1], o = !1, a = 0; n--;)'.' === r[n] ? r.splice(n, 1) : '..' === r[n] ? (r.splice(n, 1), a++) : a && (0 === n && (o = !0), r.splice(n, 1), a--);
                return o && r.unshift(''), ('.' === i || '..' === i) && r.push(''), r.join('/');
            }(this.pathname, t.pathname)), '/' !== this.pathname.charAt(0) && m(this.protocol) && (this.pathname = '/' + this.pathname), n(this.port, this.protocol) || (this.host = this.hostname, this.port = ''), this.username = this.password = '', this.auth && (~(f = this.auth.indexOf(':')) ? (this.username = this.auth.slice(0, f), this.username = encodeURIComponent(decodeURIComponent(this.username)), this.password = this.auth.slice(f + 1), this.password = encodeURIComponent(decodeURIComponent(this.password))) : this.username = encodeURIComponent(decodeURIComponent(this.auth)), this.auth = this.password ? this.username + ':' + this.password : this.username), this.origin = 'file:' !== this.protocol && m(this.protocol) && this.host ? this.protocol + '//' + this.host : 'null', this.href = this.toString();
        }
        v.prototype = {
            set: function(e, t, r) {
                switch(e){
                    case 'query':
                        'string' == typeof t && t.length && (t = (r || i.parse)(t)), this[e] = t;
                        break;
                    case 'port':
                        this[e] = t, n(t, this.protocol) ? t && (this.host = this.hostname + ':' + t) : (this.host = this.hostname, this[e] = '');
                        break;
                    case 'hostname':
                        this[e] = t, this.port && (t += ':' + this.port), this.host = t;
                        break;
                    case 'host':
                        this[e] = t, l.test(t) ? (t = t.split(':'), this.port = t.pop(), this.hostname = t.join(':')) : (this.hostname = t, this.port = '');
                        break;
                    case 'protocol':
                        this.protocol = t.toLowerCase(), this.slashes = !r;
                        break;
                    case 'pathname':
                    case 'hash':
                        if (t) {
                            var o = 'pathname' === e ? '/' : '#';
                            this[e] = t.charAt(0) !== o ? o + t : t;
                        } else this[e] = t;
                        break;
                    case 'username':
                    case 'password':
                        this[e] = encodeURIComponent(t);
                        break;
                    case 'auth':
                        var a = t.indexOf(':');
                        ~a ? (this.username = t.slice(0, a), this.username = encodeURIComponent(decodeURIComponent(this.username)), this.password = t.slice(a + 1), this.password = encodeURIComponent(decodeURIComponent(this.password))) : this.username = encodeURIComponent(decodeURIComponent(t));
                }
                for(var s = 0; s < h.length; s++){
                    var u = h[s];
                    u[4] && (this[u[1]] = this[u[1]].toLowerCase());
                }
                return this.auth = this.password ? this.username + ':' + this.password : this.username, this.origin = 'file:' !== this.protocol && m(this.protocol) && this.host ? this.protocol + '//' + this.host : 'null', this.href = this.toString(), this;
            },
            toString: function(e) {
                e && 'function' == typeof e || (e = i.stringify);
                var t, r = this.host, n = this.protocol;
                n && ':' !== n.charAt(n.length - 1) && (n += ':');
                var o = n + (this.protocol && this.slashes || m(this.protocol) ? '//' : '');
                return this.username ? (o += this.username, this.password && (o += ':' + this.password), o += '@') : this.password ? (o += ':' + this.password, o += '@') : 'file:' !== this.protocol && m(this.protocol) && !r && '/' !== this.pathname && (o += '@'), (':' === r[r.length - 1] || l.test(this.hostname) && !this.port) && (r += ':'), o += r + this.pathname, (t = 'object' == typeof this.query ? e(this.query) : this.query) && (o += '?' !== t.charAt(0) ? '?' + t : t), this.hash && (o += this.hash), o;
            }
        }, v.extractProtocol = g, v.location = p, v.trimLeft = d, v.qs = i, e.exports = v;
    },
    488: function() {},
    284: function(e, t) {
        !function(r, n) {
            function i(e) {
                return e.default || e;
            }
            "function" == typeof define && define.amd ? define([], function() {
                var e = {};
                return n(e), i(e);
            }) : (n(t), e.exports = i(t));
        }("undefined" != typeof globalThis ? globalThis : "undefined" != typeof self && self, function(e) {
            "use strict";
            Object.defineProperty(e, "__esModule", {
                value: !0
            }), e.default = void 0;
            var t = null;
            try {
                t = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([
                    0,
                    97,
                    115,
                    109,
                    1,
                    0,
                    0,
                    0,
                    1,
                    13,
                    2,
                    96,
                    0,
                    1,
                    127,
                    96,
                    4,
                    127,
                    127,
                    127,
                    127,
                    1,
                    127,
                    3,
                    7,
                    6,
                    0,
                    1,
                    1,
                    1,
                    1,
                    1,
                    6,
                    6,
                    1,
                    127,
                    1,
                    65,
                    0,
                    11,
                    7,
                    50,
                    6,
                    3,
                    109,
                    117,
                    108,
                    0,
                    1,
                    5,
                    100,
                    105,
                    118,
                    95,
                    115,
                    0,
                    2,
                    5,
                    100,
                    105,
                    118,
                    95,
                    117,
                    0,
                    3,
                    5,
                    114,
                    101,
                    109,
                    95,
                    115,
                    0,
                    4,
                    5,
                    114,
                    101,
                    109,
                    95,
                    117,
                    0,
                    5,
                    8,
                    103,
                    101,
                    116,
                    95,
                    104,
                    105,
                    103,
                    104,
                    0,
                    0,
                    10,
                    191,
                    1,
                    6,
                    4,
                    0,
                    35,
                    0,
                    11,
                    36,
                    1,
                    1,
                    126,
                    32,
                    0,
                    173,
                    32,
                    1,
                    173,
                    66,
                    32,
                    134,
                    132,
                    32,
                    2,
                    173,
                    32,
                    3,
                    173,
                    66,
                    32,
                    134,
                    132,
                    126,
                    34,
                    4,
                    66,
                    32,
                    135,
                    167,
                    36,
                    0,
                    32,
                    4,
                    167,
                    11,
                    36,
                    1,
                    1,
                    126,
                    32,
                    0,
                    173,
                    32,
                    1,
                    173,
                    66,
                    32,
                    134,
                    132,
                    32,
                    2,
                    173,
                    32,
                    3,
                    173,
                    66,
                    32,
                    134,
                    132,
                    127,
                    34,
                    4,
                    66,
                    32,
                    135,
                    167,
                    36,
                    0,
                    32,
                    4,
                    167,
                    11,
                    36,
                    1,
                    1,
                    126,
                    32,
                    0,
                    173,
                    32,
                    1,
                    173,
                    66,
                    32,
                    134,
                    132,
                    32,
                    2,
                    173,
                    32,
                    3,
                    173,
                    66,
                    32,
                    134,
                    132,
                    128,
                    34,
                    4,
                    66,
                    32,
                    135,
                    167,
                    36,
                    0,
                    32,
                    4,
                    167,
                    11,
                    36,
                    1,
                    1,
                    126,
                    32,
                    0,
                    173,
                    32,
                    1,
                    173,
                    66,
                    32,
                    134,
                    132,
                    32,
                    2,
                    173,
                    32,
                    3,
                    173,
                    66,
                    32,
                    134,
                    132,
                    129,
                    34,
                    4,
                    66,
                    32,
                    135,
                    167,
                    36,
                    0,
                    32,
                    4,
                    167,
                    11,
                    36,
                    1,
                    1,
                    126,
                    32,
                    0,
                    173,
                    32,
                    1,
                    173,
                    66,
                    32,
                    134,
                    132,
                    32,
                    2,
                    173,
                    32,
                    3,
                    173,
                    66,
                    32,
                    134,
                    132,
                    130,
                    34,
                    4,
                    66,
                    32,
                    135,
                    167,
                    36,
                    0,
                    32,
                    4,
                    167,
                    11
                ])), {}).exports;
            } catch  {}
            function r(e, t, r) {
                this.low = 0 | e, this.high = 0 | t, this.unsigned = !!r;
            }
            function n(e) {
                return !0 === (e && e.__isLong__);
            }
            function i(e) {
                var t = Math.clz32(e & -e);
                return e ? 31 - t : t;
            }
            r.prototype.__isLong__, Object.defineProperty(r.prototype, "__isLong__", {
                value: !0
            }), r.isLong = n;
            var o = {}, a = {};
            function s(e, t) {
                var r, n, i;
                if (t) return (e >>>= 0, (i = 0 <= e && e < 256) && (n = a[e])) ? n : (r = u(e, 0, !0), i && (a[e] = r), r);
                return (e |= 0, (i = -128 <= e && e < 128) && (n = o[e])) ? n : (r = u(e, e < 0 ? -1 : 0, !1), i && (o[e] = r), r);
            }
            function l(e, t) {
                if (isNaN(e)) return t ? y : v;
                if (t) {
                    if (e < 0) return y;
                    if (e >= p) return O;
                } else {
                    if (e <= -m) return k;
                    if (e + 1 >= m) return x;
                }
                return e < 0 ? l(-e, t).neg() : u(e % f | 0, e / f | 0, t);
            }
            function u(e, t, n) {
                return new r(e, t, n);
            }
            r.fromInt = s, r.fromNumber = l, r.fromBits = u;
            var c = Math.pow;
            function d(e, t, r) {
                if (0 === e.length) throw Error("empty string");
                if ("number" == typeof t ? (r = t, t = !1) : t = !!t, "NaN" === e || "Infinity" === e || "+Infinity" === e || "-Infinity" === e) return t ? y : v;
                if ((r = r || 10) < 2 || 36 < r) throw RangeError("radix");
                if ((n = e.indexOf("-")) > 0) throw Error("interior hyphen");
                if (0 === n) return d(e.substring(1), t, r).neg();
                for(var n, i = l(c(r, 8)), o = v, a = 0; a < e.length; a += 8){
                    var s = Math.min(8, e.length - a), u = parseInt(e.substring(a, a + s), r);
                    if (s < 8) {
                        var h = l(c(r, s));
                        o = o.mul(h).add(l(u));
                    } else o = (o = o.mul(i)).add(l(u));
                }
                return o.unsigned = t, o;
            }
            function h(e, t) {
                return "number" == typeof e ? l(e, t) : "string" == typeof e ? d(e, t) : u(e.low, e.high, "boolean" == typeof t ? t : e.unsigned);
            }
            r.fromString = d, r.fromValue = h;
            var f = 4294967296, p = 18446744073709552000, m = 9223372036854776000, g = s(16777216), v = s(0);
            r.ZERO = v;
            var y = s(0, !0);
            r.UZERO = y;
            var b = s(1);
            r.ONE = b;
            var w = s(1, !0);
            r.UONE = w;
            var _ = s(-1);
            r.NEG_ONE = _;
            var x = u(-1, 2147483647, !1);
            r.MAX_VALUE = x;
            var O = u(-1, -1, !0);
            r.MAX_UNSIGNED_VALUE = O;
            var k = u(0, -2147483648, !1);
            r.MIN_VALUE = k;
            var S = r.prototype;
            S.toInt = function() {
                return this.unsigned ? this.low >>> 0 : this.low;
            }, S.toNumber = function() {
                return this.unsigned ? (this.high >>> 0) * f + (this.low >>> 0) : this.high * f + (this.low >>> 0);
            }, S.toString = function(e) {
                if ((e = e || 10) < 2 || 36 < e) throw RangeError("radix");
                if (this.isZero()) return "0";
                if (this.isNegative()) if (!this.eq(k)) return "-" + this.neg().toString(e);
                else {
                    var t = l(e), r = this.div(t), n = r.mul(t).sub(this);
                    return r.toString(e) + n.toInt().toString(e);
                }
                for(var i = l(c(e, 6), this.unsigned), o = this, a = "";;){
                    var s = o.div(i), u = (o.sub(s.mul(i)).toInt() >>> 0).toString(e);
                    if ((o = s).isZero()) return u + a;
                    for(; u.length < 6;)u = "0" + u;
                    a = "" + u + a;
                }
            }, S.getHighBits = function() {
                return this.high;
            }, S.getHighBitsUnsigned = function() {
                return this.high >>> 0;
            }, S.getLowBits = function() {
                return this.low;
            }, S.getLowBitsUnsigned = function() {
                return this.low >>> 0;
            }, S.getNumBitsAbs = function() {
                if (this.isNegative()) return this.eq(k) ? 64 : this.neg().getNumBitsAbs();
                for(var e = 0 != this.high ? this.high : this.low, t = 31; t > 0 && (e & 1 << t) == 0; t--);
                return 0 != this.high ? t + 33 : t + 1;
            }, S.isSafeInteger = function() {
                var e = this.high >> 21;
                return !e || !this.unsigned && -1 === e && (0 !== this.low || -2097152 !== this.high);
            }, S.isZero = function() {
                return 0 === this.high && 0 === this.low;
            }, S.eqz = S.isZero, S.isNegative = function() {
                return !this.unsigned && this.high < 0;
            }, S.isPositive = function() {
                return this.unsigned || this.high >= 0;
            }, S.isOdd = function() {
                return (1 & this.low) == 1;
            }, S.isEven = function() {
                return (1 & this.low) == 0;
            }, S.equals = function(e) {
                return n(e) || (e = h(e)), (this.unsigned === e.unsigned || this.high >>> 31 != 1 || e.high >>> 31 != 1) && this.high === e.high && this.low === e.low;
            }, S.eq = S.equals, S.notEquals = function(e) {
                return !this.eq(e);
            }, S.neq = S.notEquals, S.ne = S.notEquals, S.lessThan = function(e) {
                return 0 > this.comp(e);
            }, S.lt = S.lessThan, S.lessThanOrEqual = function(e) {
                return 0 >= this.comp(e);
            }, S.lte = S.lessThanOrEqual, S.le = S.lessThanOrEqual, S.greaterThan = function(e) {
                return this.comp(e) > 0;
            }, S.gt = S.greaterThan, S.greaterThanOrEqual = function(e) {
                return this.comp(e) >= 0;
            }, S.gte = S.greaterThanOrEqual, S.ge = S.greaterThanOrEqual, S.compare = function(e) {
                if (n(e) || (e = h(e)), this.eq(e)) return 0;
                var t = this.isNegative(), r = e.isNegative();
                return t && !r ? -1 : !t && r ? 1 : this.unsigned ? e.high >>> 0 > this.high >>> 0 || e.high === this.high && e.low >>> 0 > this.low >>> 0 ? -1 : 1 : this.sub(e).isNegative() ? -1 : 1;
            }, S.comp = S.compare, S.negate = function() {
                return !this.unsigned && this.eq(k) ? k : this.not().add(b);
            }, S.neg = S.negate, S.add = function(e) {
                n(e) || (e = h(e));
                var t, r, i = this.high >>> 16, o = 0xffff & this.high, a = this.low >>> 16, s = 0xffff & this.low, l = e.high >>> 16, c = 0xffff & e.high, d = e.low >>> 16, f = 0xffff & e.low, p = 0, m = 0;
                return t = 0 + ((r = 0 + (s + f)) >>> 16), r &= 0xffff, t += a + d, m += t >>> 16, t &= 0xffff, m += o + c, p += m >>> 16, m &= 0xffff, p += i + l, u(t << 16 | r, (p &= 0xffff) << 16 | m, this.unsigned);
            }, S.subtract = function(e) {
                return n(e) || (e = h(e)), this.add(e.neg());
            }, S.sub = S.subtract, S.multiply = function(e) {
                if (this.isZero()) return this;
                if (n(e) || (e = h(e)), t) return u(t.mul(this.low, this.high, e.low, e.high), t.get_high(), this.unsigned);
                if (e.isZero()) return this.unsigned ? y : v;
                if (this.eq(k)) return e.isOdd() ? k : v;
                if (e.eq(k)) return this.isOdd() ? k : v;
                if (this.isNegative()) if (e.isNegative()) return this.neg().mul(e.neg());
                else return this.neg().mul(e).neg();
                if (e.isNegative()) return this.mul(e.neg()).neg();
                if (this.lt(g) && e.lt(g)) return l(this.toNumber() * e.toNumber(), this.unsigned);
                var r, i, o = this.high >>> 16, a = 0xffff & this.high, s = this.low >>> 16, c = 0xffff & this.low, d = e.high >>> 16, f = 0xffff & e.high, p = e.low >>> 16, m = 0xffff & e.low, b = 0, w = 0;
                return r = 0 + ((i = 0 + c * m) >>> 16), i &= 0xffff, r += s * m, w += r >>> 16, r &= 0xffff, r += c * p, w += r >>> 16, r &= 0xffff, w += a * m, b += w >>> 16, w &= 0xffff, w += s * p, b += w >>> 16, w &= 0xffff, w += c * f, b += w >>> 16, w &= 0xffff, b += o * m + a * p + s * f + c * d, u(r << 16 | i, (b &= 0xffff) << 16 | w, this.unsigned);
            }, S.mul = S.multiply, S.divide = function(e) {
                if (n(e) || (e = h(e)), e.isZero()) throw Error("division by zero");
                if (t) {
                    var r, i, o;
                    return this.unsigned || -2147483648 !== this.high || -1 !== e.low || -1 !== e.high ? u((this.unsigned ? t.div_u : t.div_s)(this.low, this.high, e.low, e.high), t.get_high(), this.unsigned) : this;
                }
                if (this.isZero()) return this.unsigned ? y : v;
                if (this.unsigned) {
                    if (e.unsigned || (e = e.toUnsigned()), e.gt(this)) return y;
                    if (e.gt(this.shru(1))) return w;
                    o = y;
                } else {
                    if (this.eq(k)) if (e.eq(b) || e.eq(_)) return k;
                    else return e.eq(k) ? b : (r = this.shr(1).div(e).shl(1)).eq(v) ? e.isNegative() ? b : _ : (i = this.sub(e.mul(r)), o = r.add(i.div(e)));
                    if (e.eq(k)) return this.unsigned ? y : v;
                    if (this.isNegative()) return e.isNegative() ? this.neg().div(e.neg()) : this.neg().div(e).neg();
                    if (e.isNegative()) return this.div(e.neg()).neg();
                    o = v;
                }
                for(i = this; i.gte(e);){
                    for(var a = Math.ceil(Math.log(r = Math.max(1, Math.floor(i.toNumber() / e.toNumber()))) / Math.LN2), s = a <= 48 ? 1 : c(2, a - 48), d = l(r), f = d.mul(e); f.isNegative() || f.gt(i);)r -= s, f = (d = l(r, this.unsigned)).mul(e);
                    d.isZero() && (d = b), o = o.add(d), i = i.sub(f);
                }
                return o;
            }, S.div = S.divide, S.modulo = function(e) {
                return (n(e) || (e = h(e)), t) ? u((this.unsigned ? t.rem_u : t.rem_s)(this.low, this.high, e.low, e.high), t.get_high(), this.unsigned) : this.sub(this.div(e).mul(e));
            }, S.mod = S.modulo, S.rem = S.modulo, S.not = function() {
                return u(~this.low, ~this.high, this.unsigned);
            }, S.countLeadingZeros = function() {
                return this.high ? Math.clz32(this.high) : Math.clz32(this.low) + 32;
            }, S.clz = S.countLeadingZeros, S.countTrailingZeros = function() {
                return this.low ? i(this.low) : i(this.high) + 32;
            }, S.ctz = S.countTrailingZeros, S.and = function(e) {
                return n(e) || (e = h(e)), u(this.low & e.low, this.high & e.high, this.unsigned);
            }, S.or = function(e) {
                return n(e) || (e = h(e)), u(this.low | e.low, this.high | e.high, this.unsigned);
            }, S.xor = function(e) {
                return n(e) || (e = h(e)), u(this.low ^ e.low, this.high ^ e.high, this.unsigned);
            }, S.shiftLeft = function(e) {
                return (n(e) && (e = e.toInt()), 0 == (e &= 63)) ? this : e < 32 ? u(this.low << e, this.high << e | this.low >>> 32 - e, this.unsigned) : u(0, this.low << e - 32, this.unsigned);
            }, S.shl = S.shiftLeft, S.shiftRight = function(e) {
                return (n(e) && (e = e.toInt()), 0 == (e &= 63)) ? this : e < 32 ? u(this.low >>> e | this.high << 32 - e, this.high >> e, this.unsigned) : u(this.high >> e - 32, this.high >= 0 ? 0 : -1, this.unsigned);
            }, S.shr = S.shiftRight, S.shiftRightUnsigned = function(e) {
                return (n(e) && (e = e.toInt()), 0 == (e &= 63)) ? this : e < 32 ? u(this.low >>> e | this.high << 32 - e, this.high >>> e, this.unsigned) : 32 === e ? u(this.high, 0, this.unsigned) : u(this.high >>> e - 32, 0, this.unsigned);
            }, S.shru = S.shiftRightUnsigned, S.shr_u = S.shiftRightUnsigned, S.rotateLeft = function(e) {
                var t;
                return (n(e) && (e = e.toInt()), 0 == (e &= 63)) ? this : 32 === e ? u(this.high, this.low, this.unsigned) : e < 32 ? (t = 32 - e, u(this.low << e | this.high >>> t, this.high << e | this.low >>> t, this.unsigned)) : (e -= 32, t = 32 - e, u(this.high << e | this.low >>> t, this.low << e | this.high >>> t, this.unsigned));
            }, S.rotl = S.rotateLeft, S.rotateRight = function(e) {
                var t;
                return (n(e) && (e = e.toInt()), 0 == (e &= 63)) ? this : 32 === e ? u(this.high, this.low, this.unsigned) : e < 32 ? (t = 32 - e, u(this.high << t | this.low >>> e, this.low << t | this.high >>> e, this.unsigned)) : (e -= 32, t = 32 - e, u(this.low << t | this.high >>> e, this.high << t | this.low >>> e, this.unsigned));
            }, S.rotr = S.rotateRight, S.toSigned = function() {
                return this.unsigned ? u(this.low, this.high, !1) : this;
            }, S.toUnsigned = function() {
                return this.unsigned ? this : u(this.low, this.high, !0);
            }, S.toBytes = function(e) {
                return e ? this.toBytesLE() : this.toBytesBE();
            }, S.toBytesLE = function() {
                var e = this.high, t = this.low;
                return [
                    0xff & t,
                    t >>> 8 & 0xff,
                    t >>> 16 & 0xff,
                    t >>> 24,
                    0xff & e,
                    e >>> 8 & 0xff,
                    e >>> 16 & 0xff,
                    e >>> 24
                ];
            }, S.toBytesBE = function() {
                var e = this.high, t = this.low;
                return [
                    e >>> 24,
                    e >>> 16 & 0xff,
                    e >>> 8 & 0xff,
                    0xff & e,
                    t >>> 24,
                    t >>> 16 & 0xff,
                    t >>> 8 & 0xff,
                    0xff & t
                ];
            }, r.fromBytes = function(e, t, n) {
                return n ? r.fromBytesLE(e, t) : r.fromBytesBE(e, t);
            }, r.fromBytesLE = function(e, t) {
                return new r(e[0] | e[1] << 8 | e[2] << 16 | e[3] << 24, e[4] | e[5] << 8 | e[6] << 16 | e[7] << 24, t);
            }, r.fromBytesBE = function(e, t) {
                return new r(e[4] << 24 | e[5] << 16 | e[6] << 8 | e[7], e[0] << 24 | e[1] << 16 | e[2] << 8 | e[3], t);
            }, "function" == typeof BigInt && (r.fromBigInt = function(e, t) {
                return u(Number(BigInt.asIntN(32, e)), Number(BigInt.asIntN(32, e >> BigInt(32))), t);
            }, r.fromValue = function(e, t) {
                return "bigint" == typeof e ? r.fromBigInt(e, t) : h(e, t);
            }, S.toBigInt = function() {
                var e = BigInt(this.low >>> 0);
                return BigInt(this.unsigned ? this.high >>> 0 : this.high) << BigInt(32) | e;
            }), e.default = r;
        });
    },
    466: function(e, t) {
        (function(e) {
            'use strict';
            class t {
                constructor(){
                    this.map = new Map();
                }
                addWord(e, t) {
                    let { map: r } = this;
                    for (let t of e){
                        let e = t.codePointAt(0), n = r.get(e);
                        if (null == n) {
                            let t = new Map();
                            r.set(e, t), r = t;
                        } else r = n;
                    }
                    r.trie_val = t;
                }
                loadDict(e) {
                    if ('string' == typeof e) for (let t of e = e.split('|')){
                        let [e, r] = t.split(' ');
                        this.addWord(e, r);
                    }
                    else for (let t of e){
                        let [e, r] = t;
                        this.addWord(e, r);
                    }
                }
                loadDictGroup(e) {
                    e.forEach((e)=>{
                        this.loadDict(e);
                    });
                }
                convert(e) {
                    let t, r = this.map, n = e.length, i = [];
                    for(let o = 0; o < n;){
                        let a = r, s = 0, l;
                        for(let t = o; t < n;){
                            let r = e.codePointAt(t);
                            t += r > 0xffff ? 2 : 1;
                            let n = a.get(r);
                            if (void 0 === n) break;
                            let i = (a = n).trie_val;
                            void 0 !== i && (s = t, l = i);
                        }
                        s > 0 ? (null !== t && (i.push(e.slice(t, o)), t = null), i.push(l), o = s) : (null === t && (t = o), o += e.codePointAt(o) > 0xffff ? 2 : 1);
                    }
                    return null !== t && i.push(e.slice(t, n)), i.join('');
                }
            }
            function r(...e) {
                let n = e.map((e)=>{
                    let r = new t();
                    return r.loadDictGroup(e), r;
                });
                return function(e) {
                    return n.reduce((e, t)=>t.convert(e), e);
                };
            }
            var n = "偽 僞|參 蔘|吃 喫|唇 脣|啟 啓|媯 嬀|嫻 嫺|峰 峯|床 牀|抬 擡|汙 污|洩 泄|溈 潙|潀 潨|灶 竈|為 爲|痴 癡|痺 痹|皂 皁|眾 衆|睪 睾|秘 祕|稜 棱|簷 檐|粽 糉|缽 鉢|群 羣|著 着|蒍 蔿|裡 裏|踴 踊|韁 繮|顎 齶|鯰 鮎|麵 麪", i = "", o = "僞 偽|啓 啟|喫 吃|嫺 嫻|嬀 媯|峯 峰|幺 么|擡 抬|棱 稜|檐 簷|污 汙|泄 洩|潙 溈|潨 潀|爲 為|牀 床|痹 痺|癡 痴|皁 皂|着 著|睾 睪|祕 秘|竈 灶|糉 粽|繮 韁|纔 才|羣 群|脣 唇|蔘 參|蔿 蒍|衆 眾|裏 裡|覈 核|踊 踴|鉢 缽|鍼 針|鮎 鯰|麪 麵|齶 顎", a = Object.freeze({
                __proto__: null,
                from: {
                    cn: [
                        "",
                        ""
                    ],
                    hk: [
                        "",
                        ""
                    ],
                    tw: [
                        n,
                        i
                    ],
                    twp: [
                        n,
                        i,
                        ""
                    ],
                    jp: [
                        "",
                        "両 兩|弁 辨|欠 缺|糸 絲|芸 藝|浜 濱",
                        ""
                    ]
                },
                to: {
                    cn: [
                        "",
                        ""
                    ],
                    hk: [
                        ""
                    ],
                    tw: [
                        o
                    ],
                    twp: [
                        o,
                        "",
                        "",
                        ""
                    ],
                    jp: [
                        ""
                    ]
                }
            });
            e.Converter = function(e) {
                let t = [];
                return [
                    'from',
                    'to'
                ].forEach((r)=>{
                    if ('string' != typeof e[r]) throw Error('Please provide the `' + r + '` option');
                    't' !== e[r] && t.push(a[r][e[r]]);
                }), r.apply(null, t);
            }, e.ConverterFactory = r, e.CustomConverter = function(e) {
                return r([
                    e
                ]);
            }, e.HTMLConverter = function(e, t, r, n) {
                return {
                    convert: function() {
                        !function t(i, o) {
                            if (!(i.nodeType === Node.ELEMENT_NODE && i.classList.contains('ignore-opencc'))) {
                                if (i.lang === r ? (o = !0, i.shouldChangeLang = !0, i.lang = n) : i.lang && i.lang.length && (o = !1), o) {
                                    if ('SCRIPT' === i.tagName || 'STYLE' === i.tagName) return;
                                    'META' === i.tagName && "description" === i.name || 'META' === i.tagName && 'keywords' === i.name ? (null == i.originalContent && (i.originalContent = i.content), i.content = e(i.originalContent)) : 'IMG' === i.tagName ? (null == i.originalAlt && (i.originalAlt = i.alt), i.alt = e(i.originalAlt)) : 'INPUT' === i.tagName && 'button' === i.type && (null == i.originalValue && (i.originalValue = i.value), i.value = e(i.originalValue));
                                }
                                for (let r of i.childNodes)r.nodeType === Node.TEXT_NODE && o ? (null == r.originalString && (r.originalString = r.nodeValue), r.nodeValue = e(r.originalString)) : t(r, o);
                            }
                        }(t, !1);
                    },
                    restore: function() {
                        !function e(t) {
                            if (!(t.nodeType === Node.ELEMENT_NODE && t.classList.contains('ignore-opencc'))) for (let n of (t.shouldChangeLang && (t.lang = r), void 0 !== t.originalString && (t.nodeValue = t.originalString), 'META' === t.tagName && "description" === t.name || 'META' === t.tagName && 'keywords' === t.name ? void 0 !== t.originalContent && (t.content = t.originalContent) : 'IMG' === t.tagName ? void 0 !== t.originalAlt && (t.alt = t.originalAlt) : 'INPUT' === t.tagName && 'button' === t.type && void 0 !== t.originalValue && (t.value = t.originalValue), t.childNodes))e(n);
                        }(t);
                    }
                };
            }, e.Locale = a, e.Trie = t;
        })(t);
    },
    596: function(e, t, r) {
        e.exports = r(456);
    },
    456: function(e, t, r) {
        function n() {
            t.util._configure(), t.Writer._configure(t.BufferWriter), t.Reader._configure(t.BufferReader);
        }
        t.build = "minimal", t.Writer = r(727), t.BufferWriter = r(448), t.Reader = r(895), t.BufferReader = r(208), t.util = r(172), t.rpc = r(613), t.roots = r(87), t.configure = n, n();
    },
    895: function(e, t, r) {
        e.exports = l;
        var n, i = r(172), o = i.LongBits, a = i.utf8;
        function s(e, t) {
            return RangeError("index out of range: " + e.pos + " + " + (t || 1) + " > " + e.len);
        }
        function l(e) {
            this.buf = e, this.pos = 0, this.len = e.length;
        }
        var u = "undefined" != typeof Uint8Array ? function(e) {
            if (e instanceof Uint8Array || Array.isArray(e)) return new l(e);
            throw Error("illegal buffer");
        } : function(e) {
            if (Array.isArray(e)) return new l(e);
            throw Error("illegal buffer");
        }, c = function() {
            return i.Buffer ? function(e) {
                return (l.create = function(e) {
                    return i.Buffer.isBuffer(e) ? new n(e) : u(e);
                })(e);
            } : u;
        };
        function d() {
            var e = new o(0, 0), t = 0;
            if (this.len - this.pos > 4) {
                for(; t < 4; ++t)if (e.lo = (e.lo | (127 & this.buf[this.pos]) << 7 * t) >>> 0, this.buf[this.pos++] < 128) return e;
                if (e.lo = (e.lo | (127 & this.buf[this.pos]) << 28) >>> 0, e.hi = (e.hi | (127 & this.buf[this.pos]) >> 4) >>> 0, this.buf[this.pos++] < 128) return e;
                t = 0;
            } else {
                for(; t < 3; ++t){
                    if (this.pos >= this.len) throw s(this);
                    if (e.lo = (e.lo | (127 & this.buf[this.pos]) << 7 * t) >>> 0, this.buf[this.pos++] < 128) return e;
                }
                return e.lo = (e.lo | (127 & this.buf[this.pos++]) << 7 * t) >>> 0, e;
            }
            if (this.len - this.pos > 4) {
                for(; t < 5; ++t)if (e.hi = (e.hi | (127 & this.buf[this.pos]) << 7 * t + 3) >>> 0, this.buf[this.pos++] < 128) return e;
            } else for(; t < 5; ++t){
                if (this.pos >= this.len) throw s(this);
                if (e.hi = (e.hi | (127 & this.buf[this.pos]) << 7 * t + 3) >>> 0, this.buf[this.pos++] < 128) return e;
            }
            throw Error("invalid varint encoding");
        }
        function h(e, t) {
            return (e[t - 4] | e[t - 3] << 8 | e[t - 2] << 16 | e[t - 1] << 24) >>> 0;
        }
        function f() {
            if (this.pos + 8 > this.len) throw s(this, 8);
            return new o(h(this.buf, this.pos += 4), h(this.buf, this.pos += 4));
        }
        l.create = c(), l.prototype._slice = i.Array.prototype.subarray || i.Array.prototype.slice, l.prototype.raw = function(e, t) {
            return Array.isArray(this.buf) ? this.buf.slice(e, t) : e === t ? new this.buf.constructor(0) : this._slice.call(this.buf, e, t);
        }, l.prototype.uint32 = function() {
            var e = this.buf, t = this.pos, r = (127 & e[t]) >>> 0;
            if (e[t++] < 128 || (r = (r | (127 & e[t]) << 7) >>> 0, e[t++] < 128) || (r = (r | (127 & e[t]) << 14) >>> 0, e[t++] < 128) || (r = (r | (127 & e[t]) << 21) >>> 0, e[t++] < 128) || (r = (r | (15 & e[t]) << 28) >>> 0, e[t++] < 128)) return this.pos = t, r;
            for(var n = 0; n < 5; ++n){
                if (t >= this.len) throw this.pos = t, s(this);
                if (e[t++] < 128) return this.pos = t, r;
            }
            throw this.pos = t, Error("invalid varint encoding");
        }, l.prototype.tag = function() {
            var e = this.buf, t = this.pos, r = (127 & e[t]) >>> 0;
            if (e[t++] < 128 || (r = (r | (127 & e[t]) << 7) >>> 0, e[t++] < 128) || (r = (r | (127 & e[t]) << 14) >>> 0, e[t++] < 128) || (r = (r | (127 & e[t]) << 21) >>> 0, e[t++] < 128)) return this.pos = t, r;
            if (r = (r | (15 & e[t]) << 28) >>> 0, e[t] < 128 && (112 & e[t]) == 0) return this.pos = t + 1, r;
            throw this.pos = t + 1, Error("invalid tag encoding");
        }, l.prototype.int32 = function() {
            return 0 | this.uint32();
        }, l.prototype.sint32 = function() {
            var e = this.uint32();
            return e >>> 1 ^ -(1 & e);
        }, l.prototype.bool = function() {
            for(var e, t = !1, r = 0; r < 10; ++r){
                if (this.pos >= this.len) throw s(this);
                if (127 & (e = this.buf[this.pos++]) && (t = !0), e < 128) return t;
            }
            throw Error("invalid varint encoding");
        }, l.prototype.fixed32 = function() {
            if (this.pos + 4 > this.len) throw s(this, 4);
            return h(this.buf, this.pos += 4);
        }, l.prototype.sfixed32 = function() {
            if (this.pos + 4 > this.len) throw s(this, 4);
            return 0 | h(this.buf, this.pos += 4);
        }, l.prototype.float = function() {
            if (this.pos + 4 > this.len) throw s(this, 4);
            var e = i.float.readFloatLE(this.buf, this.pos);
            return this.pos += 4, e;
        }, l.prototype.double = function() {
            if (this.pos + 8 > this.len) throw s(this, 4);
            var e = i.float.readDoubleLE(this.buf, this.pos);
            return this.pos += 8, e;
        }, l.prototype.bytes = function() {
            var e = this.uint32(), t = this.pos, r = this.pos + e;
            if (r > this.len) throw s(this, e);
            return this.pos = r, this.raw(t, r);
        }, l.prototype.string = function() {
            var e = this.uint32(), t = this.pos, r = this.pos + e;
            if (r > this.len) throw s(this, e);
            return this.pos = r, a.read(this.buf, t, r);
        }, l.prototype.skip = function(e) {
            if ("number" == typeof e) {
                if (this.pos + e > this.len) throw s(this, e);
                this.pos += e;
            } else do if (this.pos >= this.len) throw s(this);
            while (128 & this.buf[this.pos++]);
            return this;
        }, l.recursionLimit = i.recursionLimit, l.prototype.skipType = function(e, t, r) {
            if (void 0 === t && (t = 0), t > l.recursionLimit) throw Error("max depth exceeded");
            if (0 === r) throw Error("illegal tag: field number 0");
            switch(e){
                case 0:
                    this.skip();
                    break;
                case 1:
                    this.skip(8);
                    break;
                case 2:
                    this.skip(this.uint32());
                    break;
                case 3:
                    for(;;){
                        var n = this.tag(), i = n >>> 3;
                        if (e = 7 & n, !i) throw Error("illegal tag: field number 0");
                        if (4 === e) {
                            if (void 0 !== r && i !== r) throw Error("invalid end group tag");
                            break;
                        }
                        this.skipType(e, t + 1, i);
                    }
                    break;
                case 5:
                    this.skip(4);
                    break;
                default:
                    throw Error("invalid wire type " + e + " at offset " + this.pos);
            }
            return this;
        }, l._configure = function(e) {
            n = e, l.create = c(), n._configure();
            var t = i.Long ? "toLong" : "toNumber";
            i.merge(l.prototype, {
                int64: function() {
                    return d.call(this)[t](!1);
                },
                uint64: function() {
                    return d.call(this)[t](!0);
                },
                sint64: function() {
                    return d.call(this).zzDecode()[t](!1);
                },
                fixed64: function() {
                    return f.call(this)[t](!0);
                },
                sfixed64: function() {
                    return f.call(this)[t](!1);
                }
            });
        };
    },
    208: function(e, t, r) {
        e.exports = o;
        var n = r(895);
        (o.prototype = Object.create(n.prototype)).constructor = o;
        var i = r(172);
        function o(e) {
            n.call(this, e);
        }
        o._configure = function() {
            i.Buffer && (o.prototype._slice = i.Buffer.prototype.slice);
        }, o.prototype.raw = function(e, t) {
            return e === t ? i.Buffer.alloc(0) : this._slice.call(this.buf, e, t);
        }, o.prototype.string = function() {
            var e = this.uint32(), t = this.pos, r = this.pos + e;
            if (r > this.len) throw RangeError("index out of range: " + this.pos + " + " + e + " > " + this.len);
            return this.pos = r, this.buf.utf8Slice ? this.buf.utf8Slice(t, r) : this.buf.toString("utf-8", t, r);
        }, o._configure();
    },
    87: function(e) {
        e.exports = {};
    },
    613: function(e, t, r) {
        t.Service = r(885);
    },
    885: function(e, t, r) {
        e.exports = i;
        var n = r(172);
        function i(e, t, r) {
            if ("function" != typeof e) throw TypeError("rpcImpl must be a function");
            n.EventEmitter.call(this), this.rpcImpl = e, this.requestDelimited = !!t, this.responseDelimited = !!r;
        }
        (i.prototype = Object.create(n.EventEmitter.prototype)).constructor = i, i.prototype.rpcCall = function e(t, r, i, o, a) {
            if (!o) throw TypeError("request must be specified");
            var s = this;
            if (!a) return n.asPromise(e, s, t, r, i, o);
            if (!s.rpcImpl) return void setTimeout(function() {
                a(Error("already ended"));
            }, 0);
            try {
                return s.rpcImpl(t, r[s.requestDelimited ? "encodeDelimited" : "encode"](o).finish(), function(e, r) {
                    if (e) return s.emit("error", e, t), a(e);
                    if (null === r) return void s.end(!0);
                    if (!(r instanceof i)) try {
                        r = i[s.responseDelimited ? "decodeDelimited" : "decode"](r);
                    } catch (e) {
                        return s.emit("error", e, t), a(e);
                    }
                    return s.emit("data", r, t), a(null, r);
                });
            } catch (e) {
                s.emit("error", e, t), setTimeout(function() {
                    a(e);
                }, 0);
                return;
            }
        }, i.prototype.end = function(e) {
            return this.rpcImpl && (e || this.rpcImpl(null, null, null), this.rpcImpl = null, this.emit("end").off()), this;
        };
    },
    22: function(e) {
        e.exports = function(e, t) {
            for(var r = Array(arguments.length - 1), n = 0, i = 2, o = !0; i < arguments.length;)r[n++] = arguments[i++];
            return new Promise(function(i, a) {
                r[n] = function(e) {
                    if (o) if (o = !1, e) a(e);
                    else {
                        for(var t = Array(arguments.length - 1), r = 0; r < t.length;)t[r++] = arguments[r];
                        i.apply(null, t);
                    }
                };
                try {
                    e.apply(t || null, r);
                } catch (e) {
                    o && (o = !1, a(e));
                }
            });
        };
    },
    808: function(e, t) {
        t.length = function(e) {
            var t = e.length;
            if (!t) return 0;
            for(; t > 0 && "=" === e.charAt(t - 1);)--t;
            return Math.floor(3 * t / 4);
        };
        for(var r = Array(64), n = Array(123), i = 0; i < 64;)n[r[i] = i < 26 ? i + 65 : i < 52 ? i + 71 : i < 62 ? i - 4 : i - 59 | 43] = i++;
        n[45] = 62, n[95] = 63, t.encode = function(e, t, n) {
            for(var i, o = null, a = [], s = 0, l = 0; t < n;){
                var u = e[t++];
                switch(l){
                    case 0:
                        a[s++] = r[u >> 2], i = (3 & u) << 4, l = 1;
                        break;
                    case 1:
                        a[s++] = r[i | u >> 4], i = (15 & u) << 2, l = 2;
                        break;
                    case 2:
                        a[s++] = r[i | u >> 6], a[s++] = r[63 & u], l = 0;
                }
                s > 8191 && ((o || (o = [])).push(String.fromCharCode.apply(String, a)), s = 0);
            }
            return (l && (a[s++] = r[i], a[s++] = 61, 1 === l && (a[s++] = 61)), o) ? (s && o.push(String.fromCharCode.apply(String, a.slice(0, s))), o.join("")) : String.fromCharCode.apply(String, a.slice(0, s));
        };
        var o = "invalid encoding";
        t.decode = function(e, t, r) {
            for(var i, a = r, s = 0, l = 0; l < e.length;){
                var u = e.charCodeAt(l++);
                if (61 === u && s > 1) break;
                if (void 0 === (u = n[u])) throw Error(o);
                switch(s){
                    case 0:
                        i = u, s = 1;
                        break;
                    case 1:
                        t[r++] = i << 2 | (48 & u) >> 4, i = u, s = 2;
                        break;
                    case 2:
                        t[r++] = (15 & i) << 4 | (60 & u) >> 2, i = u, s = 3;
                        break;
                    case 3:
                        t[r++] = (3 & i) << 6 | u, s = 0;
                }
            }
            if (1 === s) throw Error(o);
            return r - a;
        };
        var a = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/, s = /[-_]/, l = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2}(?:==)?|[A-Za-z0-9_-]{3}=?)?$/;
        t.test = function(e) {
            return a.test(e) || s.test(e) && l.test(e);
        };
    },
    357: function(e) {
        function t() {
            this._listeners = Object.create(null);
        }
        e.exports = t, t.prototype.on = function(e, t, r) {
            return (this._listeners[e] || (this._listeners[e] = [])).push({
                fn: t,
                ctx: r || this
            }), this;
        }, t.prototype.off = function(e, t) {
            if (void 0 === e) this._listeners = Object.create(null);
            else if (void 0 === t) this._listeners[e] = [];
            else {
                var r = this._listeners[e];
                if (!r) return this;
                for(var n = 0; n < r.length;)r[n].fn === t ? r.splice(n, 1) : ++n;
            }
            return this;
        }, t.prototype.emit = function(e) {
            var t = this._listeners[e];
            if (t) {
                for(var r = [], n = 1; n < arguments.length;)r.push(arguments[n++]);
                for(n = 0; n < t.length;)t[n].fn.apply(t[n++].ctx, r);
            }
            return this;
        };
    },
    121: function(e) {
        function t(e) {
            if ("undefined" != typeof Float32Array) !function() {
                var t = new Float32Array([
                    -0
                ]), r = new Uint8Array(t.buffer), n = 128 === r[3];
                function i(e, n, i) {
                    t[0] = e, n[i] = r[0], n[i + 1] = r[1], n[i + 2] = r[2], n[i + 3] = r[3];
                }
                function o(e, n, i) {
                    t[0] = e, n[i] = r[3], n[i + 1] = r[2], n[i + 2] = r[1], n[i + 3] = r[0];
                }
                function a(e, n) {
                    return r[0] = e[n], r[1] = e[n + 1], r[2] = e[n + 2], r[3] = e[n + 3], t[0];
                }
                function s(e, n) {
                    return r[3] = e[n], r[2] = e[n + 1], r[1] = e[n + 2], r[0] = e[n + 3], t[0];
                }
                e.writeFloatLE = n ? i : o, e.writeFloatBE = n ? o : i, e.readFloatLE = n ? a : s, e.readFloatBE = n ? s : a;
            }();
            else {
                function t(e, t, r, n) {
                    var i = +(t < 0);
                    if (i && (t = -t), 0 === t) e(1 / t > 0 ? 0 : 2147483648, r, n);
                    else if (isNaN(t)) e(2143289344, r, n);
                    else if (t > 3.4028234663852886e+38) e((i << 31 | 2139095040) >>> 0, r, n);
                    else if (t < 1.1754943508222875e-38) e((i << 31 | Math.round(t / 1.401298464324817e-45)) >>> 0, r, n);
                    else {
                        var o = Math.floor(Math.log(t) / Math.LN2), a = 8388607 & Math.round(t * Math.pow(2, -o) * 8388608);
                        e((i << 31 | o + 127 << 23 | a) >>> 0, r, n);
                    }
                }
                function a(e, t, r) {
                    var n = e(t, r), i = (n >> 31) * 2 + 1, o = n >>> 23 & 255, a = 8388607 & n;
                    return 255 === o ? a ? NaN : 1 / 0 * i : 0 === o ? 1.401298464324817e-45 * i * a : i * Math.pow(2, o - 150) * (a + 8388608);
                }
                e.writeFloatLE = t.bind(null, r), e.writeFloatBE = t.bind(null, n), e.readFloatLE = a.bind(null, i), e.readFloatBE = a.bind(null, o);
            }
            if ("undefined" != typeof Float64Array) !function() {
                var t = new Float64Array([
                    -0
                ]), r = new Uint8Array(t.buffer), n = 128 === r[7];
                function i(e, n, i) {
                    t[0] = e, n[i] = r[0], n[i + 1] = r[1], n[i + 2] = r[2], n[i + 3] = r[3], n[i + 4] = r[4], n[i + 5] = r[5], n[i + 6] = r[6], n[i + 7] = r[7];
                }
                function o(e, n, i) {
                    t[0] = e, n[i] = r[7], n[i + 1] = r[6], n[i + 2] = r[5], n[i + 3] = r[4], n[i + 4] = r[3], n[i + 5] = r[2], n[i + 6] = r[1], n[i + 7] = r[0];
                }
                function a(e, n) {
                    return r[0] = e[n], r[1] = e[n + 1], r[2] = e[n + 2], r[3] = e[n + 3], r[4] = e[n + 4], r[5] = e[n + 5], r[6] = e[n + 6], r[7] = e[n + 7], t[0];
                }
                function s(e, n) {
                    return r[7] = e[n], r[6] = e[n + 1], r[5] = e[n + 2], r[4] = e[n + 3], r[3] = e[n + 4], r[2] = e[n + 5], r[1] = e[n + 6], r[0] = e[n + 7], t[0];
                }
                e.writeDoubleLE = n ? i : o, e.writeDoubleBE = n ? o : i, e.readDoubleLE = n ? a : s, e.readDoubleBE = n ? s : a;
            }();
            else {
                function s(e, t, r, n, i, o) {
                    var a, s = +(n < 0);
                    if (s && (n = -n), 0 === n) e(0, i, o + t), e(1 / n > 0 ? 0 : 2147483648, i, o + r);
                    else if (isNaN(n)) e(0, i, o + t), e(2146959360, i, o + r);
                    else if (n > 1.7976931348623157e+308) e(0, i, o + t), e((s << 31 | 2146435072) >>> 0, i, o + r);
                    else if (n < 2.2250738585072014e-308) e((a = n / 5e-324) >>> 0, i, o + t), e((s << 31 | a / 4294967296) >>> 0, i, o + r);
                    else {
                        var l = Math.floor(Math.log(n) / Math.LN2);
                        1024 === l && (l = 1023), e(4503599627370496 * (a = n * Math.pow(2, -l)) >>> 0, i, o + t), e((s << 31 | l + 1023 << 20 | 1048576 * a & 1048575) >>> 0, i, o + r);
                    }
                }
                function l(e, t, r, n, i) {
                    var o = e(n, i + t), a = e(n, i + r), s = (a >> 31) * 2 + 1, l = a >>> 20 & 2047, u = 4294967296 * (1048575 & a) + o;
                    return 2047 === l ? u ? NaN : 1 / 0 * s : 0 === l ? 5e-324 * s * u : s * Math.pow(2, l - 1075) * (u + 4503599627370496);
                }
                e.writeDoubleLE = s.bind(null, r, 0, 4), e.writeDoubleBE = s.bind(null, n, 4, 0), e.readDoubleLE = l.bind(null, i, 0, 4), e.readDoubleBE = l.bind(null, o, 4, 0);
            }
            return e;
        }
        function r(e, t, r) {
            t[r] = 255 & e, t[r + 1] = e >>> 8 & 255, t[r + 2] = e >>> 16 & 255, t[r + 3] = e >>> 24;
        }
        function n(e, t, r) {
            t[r] = e >>> 24, t[r + 1] = e >>> 16 & 255, t[r + 2] = e >>> 8 & 255, t[r + 3] = 255 & e;
        }
        function i(e, t) {
            return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
        }
        function o(e, t) {
            return (e[t] << 24 | e[t + 1] << 16 | e[t + 2] << 8 | e[t + 3]) >>> 0;
        }
        e.exports = t(t);
    },
    434: function(e) {
        e.exports = function(e) {
            try {
                var t = require(e);
                if (t && (t.length || Object.keys(t).length)) return t;
                return null;
            } catch (e) {
                return null;
            }
        };
    },
    738: function(e, t, r) {
        e.exports = i;
        var n = r(172);
        function i(e, t) {
            this.lo = e >>> 0, this.hi = t >>> 0;
        }
        var o = i.zero = new i(0, 0);
        o.toNumber = function() {
            return 0;
        }, o.zzEncode = o.zzDecode = function() {
            return this;
        }, o.length = function() {
            return 1;
        };
        var a = i.zeroHash = "\0\0\0\0\0\0\0\0";
        i.fromNumber = function(e) {
            if (0 === e) return o;
            var t = e < 0;
            t && (e = -e);
            var r = e >>> 0, n = (e - r) / 4294967296 >>> 0;
            return t && (n = ~n >>> 0, r = ~r >>> 0, ++r > 4294967295 && (r = 0, ++n > 4294967295 && (n = 0))), new i(r, n);
        }, i.from = function(e) {
            if ("number" == typeof e) return i.fromNumber(e);
            if (n.isString(e)) if (!n.Long) return i.fromNumber(parseInt(e, 10));
            else e = n.Long.fromString(e);
            return e.low || e.high ? new i(e.low >>> 0, e.high >>> 0) : o;
        }, i.prototype.toNumber = function(e) {
            if (!e && this.hi >>> 31) {
                var t = ~this.lo + 1 >>> 0, r = ~this.hi >>> 0;
                return t || (r = r + 1 >>> 0), -(t + 4294967296 * r);
            }
            return this.lo + 4294967296 * this.hi;
        }, i.prototype.toLong = function(e) {
            return n.Long ? new n.Long(0 | this.lo, 0 | this.hi, !!e) : {
                low: 0 | this.lo,
                high: 0 | this.hi,
                unsigned: !!e
            };
        };
        var s = String.prototype.charCodeAt;
        i.fromHash = function(e) {
            return e === a ? o : new i((s.call(e, 0) | s.call(e, 1) << 8 | s.call(e, 2) << 16 | s.call(e, 3) << 24) >>> 0, (s.call(e, 4) | s.call(e, 5) << 8 | s.call(e, 6) << 16 | s.call(e, 7) << 24) >>> 0);
        }, i.prototype.toHash = function() {
            return String.fromCharCode(255 & this.lo, this.lo >>> 8 & 255, this.lo >>> 16 & 255, this.lo >>> 24, 255 & this.hi, this.hi >>> 8 & 255, this.hi >>> 16 & 255, this.hi >>> 24);
        }, i.prototype.zzEncode = function() {
            var e = this.hi >> 31;
            return this.hi = ((this.hi << 1 | this.lo >>> 31) ^ e) >>> 0, this.lo = (this.lo << 1 ^ e) >>> 0, this;
        }, i.prototype.zzDecode = function() {
            var e = -(1 & this.lo);
            return this.lo = ((this.lo >>> 1 | this.hi << 31) ^ e) >>> 0, this.hi = (this.hi >>> 1 ^ e) >>> 0, this;
        }, i.prototype.length = function() {
            var e = this.lo, t = (this.lo >>> 28 | this.hi << 4) >>> 0, r = this.hi >>> 24;
            return 0 === r ? 0 === t ? e < 16384 ? e < 128 ? 1 : 2 : e < 2097152 ? 3 : 4 : t < 16384 ? t < 128 ? 5 : 6 : t < 2097152 ? 7 : 8 : r < 128 ? 9 : 10;
        };
    },
    172: function(e, t, r) {
        function n(e) {
            return "__proto__" === e || "prototype" === e || "constructor" === e;
        }
        function i(e) {
            var t = "boolean" == typeof arguments[arguments.length - 1], r = t ? arguments.length - 1 : arguments.length;
            t = t && arguments[arguments.length - 1];
            for(var i = 1; i < r; ++i){
                var o = arguments[i];
                if (o) for(var a = Object.keys(o), s = 0; s < a.length; ++s)n(a[s]) || void 0 !== e[a[s]] && t || (e[a[s]] = o[a[s]]);
            }
            return e;
        }
        function o(e) {
            function t(e, r) {
                if (!(this instanceof t)) return new t(e, r);
                Object.defineProperty(this, "message", {
                    get: function() {
                        return e;
                    }
                }), Error.captureStackTrace ? Error.captureStackTrace(this, t) : Object.defineProperty(this, "stack", {
                    value: Error().stack || ""
                }), r && i(this, r);
            }
            return t.prototype = Object.create(Error.prototype, {
                constructor: {
                    value: t,
                    writable: !0,
                    enumerable: !1,
                    configurable: !0
                },
                name: {
                    get: function() {
                        return e;
                    },
                    set: void 0,
                    enumerable: !1,
                    configurable: !0
                },
                toString: {
                    value: function() {
                        return this.name + ": " + this.message;
                    },
                    writable: !0,
                    enumerable: !1,
                    configurable: !0
                }
            }), t;
        }
        t.asPromise = r(22), t.base64 = r(808), t.EventEmitter = r(357), t.float = r(121), t.inquire = r(434), t.utf8 = r(224), t.pool = r(229), t.LongBits = r(738), t.isUnsafeProperty = n, t.isNode = !!(void 0 !== r.g && r.g && r.g.process && r.g.process.versions && r.g.process.versions.node), t.global = t.isNode && r.g || "undefined" != typeof window && window || "undefined" != typeof self && self || this, t.emptyArray = Object.freeze ? Object.freeze([]) : [], t.emptyObject = Object.freeze ? Object.freeze({}) : {}, t.isInteger = Number.isInteger || function(e) {
            return "number" == typeof e && isFinite(e) && Math.floor(e) === e;
        }, t.isString = function(e) {
            return "string" == typeof e || e instanceof String;
        }, t.isObject = function(e) {
            return e && "object" == typeof e;
        }, t.isset = t.isSet = function(e, t) {
            var r = e[t];
            return !!(null != r && e.hasOwnProperty(t)) && ("object" != typeof r || (Array.isArray(r) ? r.length : Object.keys(r).length) > 0);
        }, t.Buffer = function() {
            try {
                var e = t.global.Buffer;
                return e.prototype.utf8Write ? e : null;
            } catch (e) {
                return null;
            }
        }(), t._Buffer_from = null, t._Buffer_allocUnsafe = null, t.newBuffer = function(e) {
            return "number" == typeof e ? t.Buffer ? t._Buffer_allocUnsafe(e) : new t.Array(e) : t.Buffer ? t._Buffer_from(e) : "undefined" == typeof Uint8Array ? e : new Uint8Array(e);
        }, t.Array = "undefined" != typeof Uint8Array ? Uint8Array : Array, t.Long = t.global.dcodeIO && t.global.dcodeIO.Long || t.global.Long || function() {
            try {
                var e = r(284);
                return e && e.isLong ? e : null;
            } catch (e) {
                return null;
            }
        }(), t.key2Re = /^(?:true|false|0|1)$/, t.key32Re = /^-?(?:0|[1-9][0-9]*)$/, t.key64Re = /^(?:[\x00-\xff]{8}|-?(?:0|[1-9][0-9]*))$/, t.longToHash = function(e) {
            return e ? t.LongBits.from(e).toHash() : t.LongBits.zeroHash;
        }, t.longFromHash = function(e, r) {
            var n = t.LongBits.fromHash(e);
            return t.Long ? t.Long.fromBits(n.lo, n.hi, r) : n.toNumber(!!r);
        }, t.longFromKey = function(e, r) {
            return t.key64Re.test(e) && !t.key32Re.test(e) ? t.longFromHash(e, r) : e;
        }, t.boolFromKey = function(e) {
            return "true" === e || "1" === e;
        }, t.merge = i, t.nestingLimit = 32, t.recursionLimit = 100, t.makeProp = function(e, t, r) {
            Object.prototype.hasOwnProperty.call(e, t) || Object.defineProperty(e, t, {
                enumerable: void 0 === r || r,
                configurable: !0,
                writable: !0
            });
        }, t.lcFirst = function(e) {
            return e.charAt(0).toLowerCase() + e.substring(1);
        }, t.newError = o, t.ProtocolError = o("ProtocolError"), t.oneOfGetter = function(e) {
            for(var t = {}, r = 0; r < e.length; ++r)t[e[r]] = 1;
            return function() {
                for(var e = Object.keys(this), r = e.length - 1; r > -1; --r)if (1 === t[e[r]] && void 0 !== this[e[r]] && null !== this[e[r]]) return e[r];
            };
        }, t.oneOfSetter = function(e) {
            return function(t) {
                for(var r = 0; r < e.length; ++r)e[r] !== t && delete this[e[r]];
            };
        }, t.toJSONOptions = {
            longs: String,
            enums: String,
            bytes: String,
            json: !0
        }, t._configure = function() {
            var e = t.Buffer;
            if (!e) {
                t._Buffer_from = t._Buffer_allocUnsafe = null;
                return;
            }
            t._Buffer_from = e.from !== Uint8Array.from && e.from || function(t, r) {
                return new e(t, r);
            }, t._Buffer_allocUnsafe = e.allocUnsafe || function(t) {
                return new e(t);
            };
        };
    },
    229: function(e) {
        e.exports = function(e, t, r) {
            var n = r || 8192, i = n >>> 1, o = null, a = n;
            return function(r) {
                if (r < 1 || r > i) return e(r);
                a + r > n && (o = e(n), a = 0);
                var s = t.call(o, a, a += r);
                return 7 & a && (a = (7 | a) + 1), s;
            };
        };
    },
    224: function(e, t) {
        function r(e, t, r, n) {
            for(var i = t; i < r;){
                var o = e[i++];
                if (o <= 0x7F) n += String.fromCharCode(o);
                else if (o >= 0xC0 && o < 0xE0) {
                    var a = (0x1F & o) << 6 | 0x3F & e[i++];
                    n += a >= 0x80 ? String.fromCharCode(a) : "\ufffd";
                } else if (o >= 0xE0 && o < 0xF0) {
                    var s = (0xF & o) << 12 | (0x3F & e[i++]) << 6 | 0x3F & e[i++];
                    n += s >= 0x800 ? String.fromCharCode(s) : "\ufffd";
                } else if (o >= 0xF0) {
                    var l = (7 & o) << 18 | (0x3F & e[i++]) << 12 | (0x3F & e[i++]) << 6 | 0x3F & e[i++];
                    l < 0x10000 || l > 0x10FFFF ? n += "\ufffd" : (l -= 0x10000, n += String.fromCharCode(0xD800 + (l >> 10)), n += String.fromCharCode(0xDC00 + (0x3FF & l)));
                }
            }
            return n;
        }
        t.length = function(e) {
            for(var t = 0, r = 0, n = 0; n < e.length; ++n)(r = e.charCodeAt(n)) < 128 ? t += 1 : r < 2048 ? t += 2 : (0xFC00 & r) == 0xD800 && (0xFC00 & e.charCodeAt(n + 1)) == 0xDC00 ? (++n, t += 4) : t += 3;
            return t;
        }, t.read = function(e, t, n) {
            if (n - t < 1) return "";
            for(var i, o, a, s, l, u, c, d, h = "", f = t; f + 7 < n; f += 8){
                if (i = e[f], o = e[f + 1], a = e[f + 2], s = e[f + 3], l = e[f + 4], u = e[f + 5], (i | o | a | s | l | u | (c = e[f + 6]) | (d = e[f + 7])) & 0x80) return r(e, f, n, h);
                h += String.fromCharCode(i, o, a, s, l, u, c, d);
            }
            for(; f < n; ++f){
                if (0x80 & (i = e[f])) return r(e, f, n, h);
                h += String.fromCharCode(i);
            }
            return h;
        }, t.write = function(e, t, r) {
            for(var n, i, o = r, a = 0; a < e.length; ++a)(n = e.charCodeAt(a)) < 128 ? t[r++] = n : (n < 2048 ? t[r++] = n >> 6 | 192 : ((0xFC00 & n) == 0xD800 && (0xFC00 & (i = e.charCodeAt(a + 1))) == 0xDC00 ? (n = 0x10000 + ((0x03FF & n) << 10) + (0x03FF & i), ++a, t[r++] = n >> 18 | 240, t[r++] = n >> 12 & 63 | 128) : t[r++] = n >> 12 | 224, t[r++] = n >> 6 & 63 | 128), t[r++] = 63 & n | 128);
            return r - o;
        };
    },
    727: function(e, t, r) {
        e.exports = d;
        var n, i = r(172), o = i.LongBits, a = i.base64, s = i.utf8;
        function l(e, t, r) {
            this.fn = e, this.len = t, this.next = void 0, this.val = r;
        }
        function u() {}
        function c(e) {
            this.head = e.head, this.tail = e.tail, this.len = e.len, this.next = e.states;
        }
        function d() {
            this.len = 0, this.head = new l(u, 0, 0), this.tail = this.head, this.states = null;
        }
        var h = function() {
            return i.Buffer ? function() {
                return (d.create = function() {
                    return new n();
                })();
            } : function() {
                return new d();
            };
        };
        function f(e, t, r) {
            t[r] = 255 & e;
        }
        function p(e, t, r) {
            for(var n = 0; n < e.length;)t[r++] = e.charCodeAt(n++);
        }
        function m(e, t) {
            this.len = e, this.next = void 0, this.val = t;
        }
        function g(e, t, r) {
            for(var n = e.lo, i = e.hi; i;)t[r++] = 127 & n | 128, n = (n >>> 7 | i << 25) >>> 0, i >>>= 7;
            for(; n > 127;)t[r++] = 127 & n | 128, n >>>= 7;
            t[r++] = n;
        }
        function v(e, t, r) {
            t[r] = 255 & e, t[r + 1] = e >>> 8 & 255, t[r + 2] = e >>> 16 & 255, t[r + 3] = e >>> 24;
        }
        d.create = h(), d.alloc = function(e) {
            return new i.Array(e);
        }, i.Array !== Array && (d.alloc = i.pool(d.alloc, i.Array.prototype.subarray)), d.prototype._push = function(e, t, r) {
            return this.tail = this.tail.next = new l(e, t, r), this.len += t, this;
        }, m.prototype = Object.create(l.prototype), m.prototype.fn = function(e, t, r) {
            for(; e > 127;)t[r++] = 127 & e | 128, e >>>= 7;
            t[r] = e;
        }, d.prototype.uint32 = function(e) {
            return this.len += (this.tail = this.tail.next = new m((e >>>= 0) < 128 ? 1 : e < 16384 ? 2 : e < 2097152 ? 3 : e < 268435456 ? 4 : 5, e)).len, this;
        }, d.prototype.int32 = function(e) {
            return (e |= 0) < 0 ? this._push(g, 10, o.fromNumber(e)) : this.uint32(e);
        }, d.prototype.sint32 = function(e) {
            return this.uint32((e << 1 ^ e >> 31) >>> 0);
        }, d.prototype.uint64 = function(e) {
            var t = o.from(e);
            return this._push(g, t.length(), t);
        }, d.prototype.int64 = d.prototype.uint64, d.prototype.sint64 = function(e) {
            var t = o.from(e).zzEncode();
            return this._push(g, t.length(), t);
        }, d.prototype.bool = function(e) {
            return this._push(f, 1, +!!e);
        }, d.prototype.fixed32 = function(e) {
            return this._push(v, 4, e >>> 0);
        }, d.prototype.sfixed32 = d.prototype.fixed32, d.prototype.fixed64 = function(e) {
            var t = o.from(e);
            return this._push(v, 4, t.lo)._push(v, 4, t.hi);
        }, d.prototype.sfixed64 = d.prototype.fixed64, d.prototype.float = function(e) {
            return this._push(i.float.writeFloatLE, 4, e);
        }, d.prototype.double = function(e) {
            return this._push(i.float.writeDoubleLE, 8, e);
        };
        var y = i.Array.prototype.set ? function(e, t, r) {
            t.set(e, r);
        } : function(e, t, r) {
            for(var n = 0; n < e.length; ++n)t[r + n] = e[n];
        };
        d.prototype.bytes = function(e) {
            var t = e.length >>> 0;
            if (!t) return this._push(f, 1, 0);
            if (i.isString(e)) {
                var r = d.alloc(t = a.length(e));
                a.decode(e, r, 0), e = r;
            }
            return this.uint32(t)._push(y, t, e);
        }, d.prototype.raw = function(e) {
            var t = e.length >>> 0;
            return t ? this._push(y, t, e) : this;
        }, d.prototype.string = function(e) {
            var t = s.length(e);
            return t ? this.uint32(t)._push(t === e.length ? p : s.write, t, e) : this._push(f, 1, 0);
        }, d.prototype.fork = function() {
            return this.states = new c(this), this.head = this.tail = new l(u, 0, 0), this.len = 0, this;
        }, d.prototype.reset = function() {
            return this.states ? (this.head = this.states.head, this.tail = this.states.tail, this.len = this.states.len, this.states = this.states.next) : (this.head = this.tail = new l(u, 0, 0), this.len = 0), this;
        }, d.prototype.ldelim = function() {
            var e = this.head, t = this.tail, r = this.len;
            return this.reset().uint32(r), r && (this.tail.next = e.next, this.tail = t, this.len += r), this;
        }, d.prototype.finish = function() {
            return this.finishInto(this.constructor.alloc(this.len), 0);
        }, d.prototype.finishInto = function(e, t) {
            void 0 === t && (t = 0);
            for(var r = this.head.next, n = t; r;)r.fn(r.val, e, n), n += r.len, r = r.next;
            return e;
        }, d._configure = function(e) {
            n = e, d.create = h(), n._configure();
        };
    },
    448: function(e, t, r) {
        e.exports = o;
        var n = r(727);
        (o.prototype = Object.create(n.prototype)).constructor = o;
        var i = r(172);
        function o() {
            n.call(this);
        }
        function a(e, t, r) {
            for(var n = 0; n < e.length;)t[r++] = e.charCodeAt(n++);
        }
        function s(e, t, r) {
            e.length < 40 ? i.utf8.write(e, t, r) : t.utf8Write ? t.utf8Write(e, r) : t.write(e, r);
        }
        o._configure = function() {
            o.alloc = i._Buffer_allocUnsafe, o.writeBytesBuffer = i.Buffer && i.Buffer.prototype instanceof Uint8Array && "set" === i.Buffer.prototype.set.name ? function(e, t, r) {
                t.set(e, r);
            } : function(e, t, r) {
                if (e.copy) e.copy(t, r, 0, e.length);
                else for(var n = 0; n < e.length;)t[r++] = e[n++];
            };
        }, o.prototype.bytes = function(e) {
            i.isString(e) && (e = i._Buffer_from(e, "base64"));
            var t = e.length >>> 0;
            return this.uint32(t), t && this._push(o.writeBytesBuffer, t, e), this;
        }, o.prototype.raw = function(e) {
            var t = e.length >>> 0;
            return t ? this._push(o.writeBytesBuffer, t, e) : this;
        }, o.prototype.string = function(e) {
            var t = i.Buffer.byteLength(e);
            return this.uint32(t), t && this._push(t === e.length && t < 40 ? a : s, t, e), this;
        }, o._configure();
    }
}, g = {};
function v(e) {
    var t = g[e];
    if (void 0 !== t) return t.exports;
    var r = g[e] = {
        exports: {}
    };
    return m[e].call(r.exports, r, r.exports, v), r.exports;
}
function y(e, t) {
    let r = {
        ...e
    };
    for(let e = 0; e < t.length; e++){
        let n = t[e];
        delete r[n];
    }
    return r;
}
function b(e) {
    if (!e || 'object' != typeof e) return !1;
    let t = Object.getPrototypeOf(e);
    return (null === t || t === Object.prototype || null === Object.getPrototypeOf(t)) && '[object Object]' === Object.prototype.toString.call(e);
}
function w(e, t) {
    let r = Object.keys(t);
    for(let n = 0; n < r.length; n++){
        let i = r[n];
        if ('__proto__' === i) continue;
        let o = t[i], a = e[i];
        Array.isArray(o) ? Array.isArray(a) ? e[i] = w(a, o) : e[i] = w([], o) : b(o) ? b(a) ? e[i] = w(a, o) : e[i] = w({}, o) : (void 0 === a || void 0 !== o) && (e[i] = o);
    }
    return e;
}
v.n = (e)=>{
    var t = e && e.__esModule ? ()=>e.default : ()=>e;
    return v.d(t, {
        a: t
    }), t;
}, v.d = (e, t)=>{
    for(var r in t)v.o(t, r) && !v.o(e, r) && Object.defineProperty(e, r, {
        enumerable: !0,
        get: t[r]
    });
}, v.g = (()=>{
    if ('object' == typeof globalThis) return globalThis;
    try {
        return this || Function('return this')();
    } catch (e) {
        if ('object' == typeof window) return window;
    }
})(), v.o = (e, t)=>Object.prototype.hasOwnProperty.call(e, t);
var _ = v(682);
function x(e, t, r) {
    function n(r, n) {
        var i;
        for(let o in Object.defineProperty(r, "_zod", {
            value: r._zod ?? {},
            enumerable: !1
        }), (i = r._zod).traits ?? (i.traits = new Set()), r._zod.traits.add(e), t(r, n), a.prototype)o in r || Object.defineProperty(r, o, {
            value: a.prototype[o].bind(r)
        });
        r._zod.constr = a, r._zod.def = n;
    }
    let i = r?.Parent ?? Object;
    class o extends i {
    }
    function a(e) {
        var t;
        let i = r?.Parent ? new o() : this;
        for (let r of (n(i, e), (t = i._zod).deferred ?? (t.deferred = []), i._zod.deferred))r();
        return i;
    }
    return Object.defineProperty(o, "name", {
        value: e
    }), Object.defineProperty(a, "init", {
        value: n
    }), Object.defineProperty(a, Symbol.hasInstance, {
        value: (t)=>!!r?.Parent && t instanceof r.Parent || t?._zod?.traits?.has(e)
    }), Object.defineProperty(a, "name", {
        value: e
    }), a;
}
Object.freeze({
    status: "aborted"
}), Symbol("zod_brand");
class O extends Error {
    constructor(){
        super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
    }
}
let k = {};
function S(e) {
    return e && Object.assign(k, e), k;
}
function P(e, t = "|") {
    return e.map((e)=>W(e)).join(t);
}
function I(e, t) {
    return "bigint" == typeof t ? t.toString() : t;
}
function E(e) {
    return {
        get value () {
            {
                let t = e();
                return Object.defineProperty(this, "value", {
                    value: t
                }), t;
            }
        }
    };
}
function z(e) {
    return null == e;
}
function N(e) {
    let t = +!!e.startsWith("^"), r = e.endsWith("$") ? e.length - 1 : e.length;
    return e.slice(t, r);
}
let j = Symbol("evaluating");
function $(e, t, r) {
    let n;
    Object.defineProperty(e, t, {
        get () {
            if (n !== j) return void 0 === n && (n = j, n = r()), n;
        },
        set (r) {
            Object.defineProperty(e, t, {
                value: r
            });
        },
        configurable: !0
    });
}
function T(e) {
    return Object.create(Object.getPrototypeOf(e), Object.getOwnPropertyDescriptors(e));
}
function A(e, t, r) {
    Object.defineProperty(e, t, {
        value: r,
        writable: !0,
        enumerable: !0,
        configurable: !0
    });
}
function D(...e) {
    let t = {};
    for (let r of e)Object.assign(t, Object.getOwnPropertyDescriptors(r));
    return Object.defineProperties({}, t);
}
function C(e) {
    return JSON.stringify(e);
}
let M = "captureStackTrace" in Error ? Error.captureStackTrace : (...e)=>{};
function B(e) {
    return "object" == typeof e && null !== e && !Array.isArray(e);
}
let F = E(()=>{
    if ("undefined" != typeof navigator && navigator?.userAgent?.includes("Cloudflare")) return !1;
    try {
        return Function(""), !0;
    } catch (e) {
        return !1;
    }
});
function L(e) {
    if (!1 === B(e)) return !1;
    let t = e.constructor;
    if (void 0 === t) return !0;
    let r = t.prototype;
    return !1 !== B(r) && !1 !== Object.prototype.hasOwnProperty.call(r, "isPrototypeOf");
}
function Z(e) {
    return L(e) ? {
        ...e
    } : e;
}
let R = new Set([
    "string",
    "number",
    "symbol"
]), U = new Set([
    "string",
    "number",
    "bigint",
    "boolean",
    "symbol",
    "undefined"
]);
function q(e) {
    return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function V(e, t, r) {
    let n = new e._zod.constr(t ?? e._zod.def);
    return (!t || r?.parent) && (n._zod.parent = e), n;
}
function H(e) {
    if (!e) return {};
    if ("string" == typeof e) return {
        error: ()=>e
    };
    if (e?.message !== void 0) {
        if (e?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
        e.error = e.message;
    }
    return (delete e.message, "string" == typeof e.error) ? {
        ...e,
        error: ()=>e.error
    } : e;
}
function W(e) {
    return "bigint" == typeof e ? e.toString() + "n" : "string" == typeof e ? `"${e}"` : `${e}`;
}
let K = {
    safeint: [
        Number.MIN_SAFE_INTEGER,
        Number.MAX_SAFE_INTEGER
    ],
    int32: [
        -2147483648,
        2147483647
    ],
    uint32: [
        0,
        4294967295
    ],
    float32: [
        -3.4028234663852886e+38,
        3.4028234663852886e38
    ],
    float64: [
        -Number.MAX_VALUE,
        Number.MAX_VALUE
    ]
}, G = {
    int64: [
        BigInt("-9223372036854775808"),
        BigInt("9223372036854775807")
    ],
    uint64: [
        BigInt(0),
        BigInt("18446744073709551615")
    ]
};
function Y(e, t = 0) {
    for(let r = t; r < e.issues.length; r++)if (e.issues[r]?.continue !== !0) return !0;
    return !1;
}
function J(e, t) {
    return t.map((t)=>(t.path ?? (t.path = []), t.path.unshift(e), t));
}
function X(e) {
    return "string" == typeof e ? e : e?.message;
}
function Q(e, t, r) {
    let n = {
        ...e,
        path: e.path ?? []
    };
    return e.message || (n.message = X(e.inst?._zod.def?.error?.(e)) ?? X(t?.error?.(e)) ?? X(r.customError?.(e)) ?? X(r.localeError?.(e)) ?? "Invalid input"), delete n.inst, delete n.continue, t?.reportInput || delete n.input, n;
}
function ee(e) {
    return e instanceof Set ? "set" : e instanceof Map ? "map" : e instanceof File ? "file" : "unknown";
}
function et(e) {
    return Array.isArray(e) ? "array" : "string" == typeof e ? "string" : "unknown";
}
function er(...e) {
    let [t, r, n] = e;
    return "string" == typeof t ? {
        message: t,
        code: "custom",
        input: r,
        inst: n
    } : {
        ...t
    };
}
let en = (e, t)=>{
    e.name = "$ZodError", Object.defineProperty(e, "_zod", {
        value: e._zod,
        enumerable: !1
    }), Object.defineProperty(e, "issues", {
        value: t,
        enumerable: !1
    }), e.message = JSON.stringify(t, I, 2), Object.defineProperty(e, "toString", {
        value: ()=>e.message,
        enumerable: !1
    });
}, ei = x("$ZodError", en), eo = x("$ZodError", en, {
    Parent: Error
});
function ea(e) {
    let t = [];
    for (let r of [
        ...e.issues
    ].sort((e, t)=>(e.path ?? []).length - (t.path ?? []).length))t.push(`✖ ${r.message}`), r.path?.length && t.push(`  → at ${function(e) {
        let t = [];
        for (let r of e.map((e)=>"object" == typeof e ? e.key : e))"number" == typeof r ? t.push(`[${r}]`) : "symbol" == typeof r ? t.push(`[${JSON.stringify(String(r))}]`) : /[^\w$]/.test(r) ? t.push(`[${JSON.stringify(r)}]`) : (t.length && t.push("."), t.push(r));
        return t.join("");
    }(r.path)}`);
    return t.join("\n");
}
function es(e, t, r, n, i, o, a) {
    try {
        var s = e[o](a), l = s.value;
    } catch (e) {
        r(e);
        return;
    }
    s.done ? t(l) : Promise.resolve(l).then(n, i);
}
function el(e) {
    return function() {
        var t = this, r = arguments;
        return new Promise(function(n, i) {
            var o = e.apply(t, r);
            function a(e) {
                es(o, n, i, a, s, "next", e);
            }
            function s(e) {
                es(o, n, i, a, s, "throw", e);
            }
            a(void 0);
        });
    };
}
function eu(e, t, r) {
    return t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e;
}
class ec extends Error {
    constructor(e, t, r, n){
        super(`HTTP ${e} - Expected: [${t.join(", ")}] - ${r.method} ${r.url}`), eu(this, "statusCode", void 0), eu(this, "expectedStatus", void 0), eu(this, "context", void 0), eu(this, "response", void 0), this.statusCode = e, this.expectedStatus = t, this.context = r, this.response = n, this.name = "HttpStatusError", console.error(`🚫 HTTP Request Failed: ${r.method} ${r.url}`, "Status", e), r.body && console.error("Request Body:", JSON.stringify(r.body)), r.options && console.error("Request Options:", y(r.options, [
            "schema",
            "successStatus"
        ])), console.error("Response:", {
            headers: n.headers,
            data: n.data
        });
    }
}
class ed extends Error {
    constructor(e, t, r){
        super(`Failed to parse response with schema: ${ea(r)}`), eu(this, "context", void 0), eu(this, "response", void 0), eu(this, "error", void 0), this.context = e, this.response = t, this.error = r, this.name = "HttpSchemaError", console.error(`🚫 HTTP Request Failed Failed to parse response with schema: ${ea(r)}: ${e.method} ${e.url}`), e.options && console.error("Request Options:", y(e.options, [
            "schema",
            "successStatus"
        ])), console.error("Response:", {
            headers: t.headers,
            data: t.data
        });
    }
}
class eh {
    static initializeAdapter(e) {
        eh.adapter = e;
    }
    static initializeStorageAdapter(e) {
        eh.storageAdapter = e;
    }
    static getAdapter() {
        if (!eh.adapter) throw Error("@forward-widget/libs-fetch: fetch adapter has not been initialized");
        return eh.adapter;
    }
    setCookie(e) {
        this.cookie = w(this.cookie, e);
    }
    getCookie(e) {
        return this.cookie[e];
    }
    setHeaders(e) {
        this.headers = w(this.headers, e);
    }
    get(e, t) {
        return el(function*() {
            var r;
            null != t || (t = {}), null != (r = t).headers || (r.headers = {}), t.headers = this.buildHeaders(t.headers);
            let n = yield this.executeRequest("GET", e, t), i = {
                url: e,
                method: "GET",
                options: t
            };
            return this.handleResponse(n, i, t);
        }).call(this);
    }
    post(e, t, r) {
        return el(function*() {
            var n;
            null != r || (r = {}), null != (n = r).headers || (n.headers = {}), r.headers = this.buildHeaders(r.headers);
            let i = yield this.executeRequest("POST", e, t, r), o = {
                url: e,
                method: "POST",
                body: t,
                options: r
            };
            return this.handleResponse(i, o, r);
        }).call(this);
    }
    buildHeaders(e) {
        let t = Object.entries(this.cookie).map(([e, t])=>`${e}=${t}`).join("; ");
        return function(e) {
            for(var t = 1; t < arguments.length; t++){
                var r = null != arguments[t] ? arguments[t] : {}, n = Object.keys(r);
                "function" == typeof Object.getOwnPropertySymbols && (n = n.concat(Object.getOwnPropertySymbols(r).filter(function(e) {
                    return Object.getOwnPropertyDescriptor(r, e).enumerable;
                }))), n.forEach(function(t) {
                    eu(e, t, r[t]);
                });
            }
            return e;
        }({}, this.headers, t && {
            Cookie: t
        }, e);
    }
    executeRequest(e, t, r, n) {
        return el(function*() {
            var i, o, a;
            let s = "GET" === e, l = null != (i = s ? r : n) ? i : {}, u = this.getCacheConfig(l), c = null != (o = this.storageAdapter) ? o : eh.storageAdapter;
            if ((null == u ? void 0 : u.cacheKey) && c) {
                let e = yield c.getJson(u.cacheKey);
                if (e) return console.debug("♻️ fetch cache hit", u.cacheKey), {
                    data: e,
                    statusCode: 200,
                    headers: {},
                    fromCache: !0
                };
            }
            let d = s ? void 0 : r, { schema: h, params: f } = l, p = function(e, t) {
                if (null == e) return {};
                var r, n, i = function(e, t) {
                    if (null == e) return {};
                    var r, n, i = {}, o = Object.keys(e);
                    for(n = 0; n < o.length; n++)r = o[n], t.indexOf(r) >= 0 || (i[r] = e[r]);
                    return i;
                }(e, t);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    for(n = 0; n < o.length; n++)r = o[n], !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
                }
                return i;
            }(l, [
                "schema",
                "params"
            ]), m = t;
            f && (m = `${t}?${(0, _.stringify)(f)}`), console.debug("⬆️ fetch", m, null != d ? d : "", p);
            let g = null != (a = this.adapter) ? a : eh.getAdapter();
            return s ? g.get(m, p) : g.post(m, d, p);
        }).call(this);
    }
    getCacheConfig(e) {
        return "string" == typeof (null == e ? void 0 : e.cache) ? {
            cacheKey: e.cache,
            ttl: void 0
        } : null == e ? void 0 : e.cache;
    }
    constructor(e = {}){
        var t, r;
        eu(this, "cookie", void 0), eu(this, "headers", void 0), eu(this, "adapter", void 0), eu(this, "storageAdapter", void 0), eu(this, "handleResponse", (e, t, r)=>{
            var n, i;
            if (e.fromCache) return e;
            if ((null == r || null == (n = r.successStatus) ? void 0 : n.length) && !r.successStatus.includes(e.statusCode)) throw new ec(e.statusCode, r.successStatus, t, e);
            if (null == r ? void 0 : r.schema) {
                let n = r.schema.safeParse(e.data);
                if (!n.success) throw new ed(t, e, n.error);
                e.data = n.data;
            }
            let o = e.headers["set-cookie"] || e.headers["Set-Cookie"];
            if (o) {
                let e = o.split(",").reduce((e, t)=>{
                    if (!t) return e;
                    let [r] = t.split(";"), [n, ...i] = r.split("=");
                    return n && i.length > 0 && (e[n.trim()] = i.join("=").trim()), e;
                }, {});
                this.setCookie(e);
            }
            let a = this.getCacheConfig(r), s = null != (i = this.storageAdapter) ? i : eh.storageAdapter;
            return (null == a ? void 0 : a.cacheKey) && s && s.setJson(a.cacheKey, e.data, {
                ttl: a.ttl
            }), e;
        }), this.cookie = null != (t = e.cookie) ? t : {}, this.headers = null != (r = e.headers) ? r : {}, this.adapter = e.adapter, this.storageAdapter = e.storageAdapter;
    }
}
function ef(e) {
    try {
        if (!e) return null;
        return JSON.parse(e);
    } catch (e) {
        return null;
    }
}
eu(eh, "adapter", void 0), eu(eh, "storageAdapter", void 0);
let ep = /^[cC][^\s-]{8,}$/, em = /^[0-9a-z]+$/, eg = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/, ev = /^[0-9a-vA-V]{20}$/, ey = /^[A-Za-z0-9]{27}$/, eb = /^[a-zA-Z0-9_-]{21}$/, ew = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, e_ = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, ex = (e)=>e ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/, eO = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, ek = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, eS = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})$/, eP = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, eI = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, eE = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, ez = /^[A-Za-z0-9_-]*$/, eN = /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/, ej = /^\+(?:[0-9]){6,14}[0-9]$/, e$ = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", eT = RegExp(`^${e$}$`);
function eA(e) {
    let t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
    return "number" == typeof e.precision ? -1 === e.precision ? `${t}` : 0 === e.precision ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
let eD = /^\d+n?$/, eC = /^\d+$/, eM = /^-?\d+(?:\.\d+)?/i, eB = /true|false/i, eF = /null/i, eL = /undefined/i, eZ = /^[^A-Z]*$/, eR = /^[^a-z]*$/, eU = x("$ZodCheck", (e, t)=>{
    var r;
    e._zod ?? (e._zod = {}), e._zod.def = t, (r = e._zod).onattach ?? (r.onattach = []);
}), eq = {
    number: "number",
    bigint: "bigint",
    object: "date"
}, eV = x("$ZodCheckLessThan", (e, t)=>{
    eU.init(e, t);
    let r = eq[typeof t.value];
    e._zod.onattach.push((e)=>{
        let r = e._zod.bag, n = (t.inclusive ? r.maximum : r.exclusiveMaximum) ?? 1 / 0;
        t.value < n && (t.inclusive ? r.maximum = t.value : r.exclusiveMaximum = t.value);
    }), e._zod.check = (n)=>{
        (t.inclusive ? n.value <= t.value : n.value < t.value) || n.issues.push({
            origin: r,
            code: "too_big",
            maximum: t.value,
            input: n.value,
            inclusive: t.inclusive,
            inst: e,
            continue: !t.abort
        });
    };
}), eH = x("$ZodCheckGreaterThan", (e, t)=>{
    eU.init(e, t);
    let r = eq[typeof t.value];
    e._zod.onattach.push((e)=>{
        let r = e._zod.bag, n = (t.inclusive ? r.minimum : r.exclusiveMinimum) ?? -1 / 0;
        t.value > n && (t.inclusive ? r.minimum = t.value : r.exclusiveMinimum = t.value);
    }), e._zod.check = (n)=>{
        (t.inclusive ? n.value >= t.value : n.value > t.value) || n.issues.push({
            origin: r,
            code: "too_small",
            minimum: t.value,
            input: n.value,
            inclusive: t.inclusive,
            inst: e,
            continue: !t.abort
        });
    };
}), eW = x("$ZodCheckMultipleOf", (e, t)=>{
    eU.init(e, t), e._zod.onattach.push((e)=>{
        var r;
        (r = e._zod.bag).multipleOf ?? (r.multipleOf = t.value);
    }), e._zod.check = (r)=>{
        if (typeof r.value != typeof t.value) throw Error("Cannot mix number and bigint in multiple_of check.");
        ("bigint" == typeof r.value ? r.value % t.value === BigInt(0) : 0 === function(e, t) {
            let r = (e.toString().split(".")[1] || "").length, n = t.toString(), i = (n.split(".")[1] || "").length;
            if (0 === i && /\d?e-\d?/.test(n)) {
                let e = n.match(/\d?e-(\d?)/);
                e?.[1] && (i = Number.parseInt(e[1]));
            }
            let o = r > i ? r : i;
            return Number.parseInt(e.toFixed(o).replace(".", "")) % Number.parseInt(t.toFixed(o).replace(".", "")) / 10 ** o;
        }(r.value, t.value)) || r.issues.push({
            origin: typeof r.value,
            code: "not_multiple_of",
            divisor: t.value,
            input: r.value,
            inst: e,
            continue: !t.abort
        });
    };
}), eK = x("$ZodCheckNumberFormat", (e, t)=>{
    eU.init(e, t), t.format = t.format || "float64";
    let r = t.format?.includes("int"), n = r ? "int" : "number", [i, o] = K[t.format];
    e._zod.onattach.push((e)=>{
        let n = e._zod.bag;
        n.format = t.format, n.minimum = i, n.maximum = o, r && (n.pattern = eC);
    }), e._zod.check = (a)=>{
        let s = a.value;
        if (r) {
            if (!Number.isInteger(s)) return void a.issues.push({
                expected: n,
                format: t.format,
                code: "invalid_type",
                continue: !1,
                input: s,
                inst: e
            });
            if (!Number.isSafeInteger(s)) return void (s > 0 ? a.issues.push({
                input: s,
                code: "too_big",
                maximum: Number.MAX_SAFE_INTEGER,
                note: "Integers must be within the safe integer range.",
                inst: e,
                origin: n,
                continue: !t.abort
            }) : a.issues.push({
                input: s,
                code: "too_small",
                minimum: Number.MIN_SAFE_INTEGER,
                note: "Integers must be within the safe integer range.",
                inst: e,
                origin: n,
                continue: !t.abort
            }));
        }
        s < i && a.issues.push({
            origin: "number",
            input: s,
            code: "too_small",
            minimum: i,
            inclusive: !0,
            inst: e,
            continue: !t.abort
        }), s > o && a.issues.push({
            origin: "number",
            input: s,
            code: "too_big",
            maximum: o,
            inst: e
        });
    };
}), eG = x("$ZodCheckBigIntFormat", (e, t)=>{
    eU.init(e, t);
    let [r, n] = G[t.format];
    e._zod.onattach.push((e)=>{
        let i = e._zod.bag;
        i.format = t.format, i.minimum = r, i.maximum = n;
    }), e._zod.check = (i)=>{
        let o = i.value;
        o < r && i.issues.push({
            origin: "bigint",
            input: o,
            code: "too_small",
            minimum: r,
            inclusive: !0,
            inst: e,
            continue: !t.abort
        }), o > n && i.issues.push({
            origin: "bigint",
            input: o,
            code: "too_big",
            maximum: n,
            inst: e
        });
    };
}), eY = x("$ZodCheckMaxSize", (e, t)=>{
    var r;
    eU.init(e, t), (r = e._zod.def).when ?? (r.when = (e)=>{
        let t = e.value;
        return !z(t) && void 0 !== t.size;
    }), e._zod.onattach.push((e)=>{
        let r = e._zod.bag.maximum ?? 1 / 0;
        t.maximum < r && (e._zod.bag.maximum = t.maximum);
    }), e._zod.check = (r)=>{
        let n = r.value;
        n.size <= t.maximum || r.issues.push({
            origin: ee(n),
            code: "too_big",
            maximum: t.maximum,
            input: n,
            inst: e,
            continue: !t.abort
        });
    };
}), eJ = x("$ZodCheckMinSize", (e, t)=>{
    var r;
    eU.init(e, t), (r = e._zod.def).when ?? (r.when = (e)=>{
        let t = e.value;
        return !z(t) && void 0 !== t.size;
    }), e._zod.onattach.push((e)=>{
        let r = e._zod.bag.minimum ?? -1 / 0;
        t.minimum > r && (e._zod.bag.minimum = t.minimum);
    }), e._zod.check = (r)=>{
        let n = r.value;
        n.size >= t.minimum || r.issues.push({
            origin: ee(n),
            code: "too_small",
            minimum: t.minimum,
            input: n,
            inst: e,
            continue: !t.abort
        });
    };
}), eX = ((e, t)=>{
    var r;
    eU.init(e, t), (r = e._zod.def).when ?? (r.when = (e)=>{
        let t = e.value;
        return !z(t) && void 0 !== t.size;
    }), e._zod.onattach.push((e)=>{
        let r = e._zod.bag;
        r.minimum = t.size, r.maximum = t.size, r.size = t.size;
    }), e._zod.check = (r)=>{
        let n = r.value, i = n.size;
        if (i === t.size) return;
        let o = i > t.size;
        r.issues.push({
            origin: ee(n),
            ...o ? {
                code: "too_big",
                maximum: t.size
            } : {
                code: "too_small",
                minimum: t.size
            },
            inclusive: !0,
            exact: !0,
            input: r.value,
            inst: e,
            continue: !t.abort
        });
    };
}, x("$ZodCheckMaxLength", (e, t)=>{
    var r;
    eU.init(e, t), (r = e._zod.def).when ?? (r.when = (e)=>{
        let t = e.value;
        return !z(t) && void 0 !== t.length;
    }), e._zod.onattach.push((e)=>{
        let r = e._zod.bag.maximum ?? 1 / 0;
        t.maximum < r && (e._zod.bag.maximum = t.maximum);
    }), e._zod.check = (r)=>{
        let n = r.value;
        if (n.length <= t.maximum) return;
        let i = et(n);
        r.issues.push({
            origin: i,
            code: "too_big",
            maximum: t.maximum,
            inclusive: !0,
            input: n,
            inst: e,
            continue: !t.abort
        });
    };
})), eQ = x("$ZodCheckMinLength", (e, t)=>{
    var r;
    eU.init(e, t), (r = e._zod.def).when ?? (r.when = (e)=>{
        let t = e.value;
        return !z(t) && void 0 !== t.length;
    }), e._zod.onattach.push((e)=>{
        let r = e._zod.bag.minimum ?? -1 / 0;
        t.minimum > r && (e._zod.bag.minimum = t.minimum);
    }), e._zod.check = (r)=>{
        let n = r.value;
        if (n.length >= t.minimum) return;
        let i = et(n);
        r.issues.push({
            origin: i,
            code: "too_small",
            minimum: t.minimum,
            inclusive: !0,
            input: n,
            inst: e,
            continue: !t.abort
        });
    };
}), e0 = x("$ZodCheckLengthEquals", (e, t)=>{
    var r;
    eU.init(e, t), (r = e._zod.def).when ?? (r.when = (e)=>{
        let t = e.value;
        return !z(t) && void 0 !== t.length;
    }), e._zod.onattach.push((e)=>{
        let r = e._zod.bag;
        r.minimum = t.length, r.maximum = t.length, r.length = t.length;
    }), e._zod.check = (r)=>{
        let n = r.value, i = n.length;
        if (i === t.length) return;
        let o = et(n), a = i > t.length;
        r.issues.push({
            origin: o,
            ...a ? {
                code: "too_big",
                maximum: t.length
            } : {
                code: "too_small",
                minimum: t.length
            },
            inclusive: !0,
            exact: !0,
            input: r.value,
            inst: e,
            continue: !t.abort
        });
    };
}), e1 = x("$ZodCheckStringFormat", (e, t)=>{
    var r, n;
    eU.init(e, t), e._zod.onattach.push((e)=>{
        let r = e._zod.bag;
        r.format = t.format, t.pattern && (r.patterns ?? (r.patterns = new Set()), r.patterns.add(t.pattern));
    }), t.pattern ? (r = e._zod).check ?? (r.check = (r)=>{
        t.pattern.lastIndex = 0, t.pattern.test(r.value) || r.issues.push({
            origin: "string",
            code: "invalid_format",
            format: t.format,
            input: r.value,
            ...t.pattern ? {
                pattern: t.pattern.toString()
            } : {},
            inst: e,
            continue: !t.abort
        });
    }) : (n = e._zod).check ?? (n.check = ()=>{});
}), e2 = x("$ZodCheckRegex", (e, t)=>{
    e1.init(e, t), e._zod.check = (r)=>{
        t.pattern.lastIndex = 0, t.pattern.test(r.value) || r.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "regex",
            input: r.value,
            pattern: t.pattern.toString(),
            inst: e,
            continue: !t.abort
        });
    };
}), e3 = x("$ZodCheckLowerCase", (e, t)=>{
    t.pattern ?? (t.pattern = eZ), e1.init(e, t);
}), e4 = x("$ZodCheckUpperCase", (e, t)=>{
    t.pattern ?? (t.pattern = eR), e1.init(e, t);
}), e6 = x("$ZodCheckIncludes", (e, t)=>{
    eU.init(e, t);
    let r = q(t.includes), n = new RegExp("number" == typeof t.position ? `^.{${t.position}}${r}` : r);
    t.pattern = n, e._zod.onattach.push((e)=>{
        let t = e._zod.bag;
        t.patterns ?? (t.patterns = new Set()), t.patterns.add(n);
    }), e._zod.check = (r)=>{
        r.value.includes(t.includes, t.position) || r.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "includes",
            includes: t.includes,
            input: r.value,
            inst: e,
            continue: !t.abort
        });
    };
}), e5 = x("$ZodCheckStartsWith", (e, t)=>{
    eU.init(e, t);
    let r = RegExp(`^${q(t.prefix)}.*`);
    t.pattern ?? (t.pattern = r), e._zod.onattach.push((e)=>{
        let t = e._zod.bag;
        t.patterns ?? (t.patterns = new Set()), t.patterns.add(r);
    }), e._zod.check = (r)=>{
        r.value.startsWith(t.prefix) || r.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "starts_with",
            prefix: t.prefix,
            input: r.value,
            inst: e,
            continue: !t.abort
        });
    };
}), e8 = x("$ZodCheckEndsWith", (e, t)=>{
    eU.init(e, t);
    let r = RegExp(`.*${q(t.suffix)}$`);
    t.pattern ?? (t.pattern = r), e._zod.onattach.push((e)=>{
        let t = e._zod.bag;
        t.patterns ?? (t.patterns = new Set()), t.patterns.add(r);
    }), e._zod.check = (r)=>{
        r.value.endsWith(t.suffix) || r.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "ends_with",
            suffix: t.suffix,
            input: r.value,
            inst: e,
            continue: !t.abort
        });
    };
});
(e, t)=>{
    eU.init(e, t);
    let r = new Set(t.mime);
    e._zod.onattach.push((e)=>{
        e._zod.bag.mime = t.mime;
    }), e._zod.check = (n)=>{
        r.has(n.value.type) || n.issues.push({
            code: "invalid_value",
            values: t.mime,
            input: n.value.type,
            inst: e,
            continue: !t.abort
        });
    };
};
let e7 = x("$ZodCheckOverwrite", (e, t)=>{
    eU.init(e, t), e._zod.check = (e)=>{
        e.value = t.tx(e.value);
    };
});
class e9 {
    constructor(e = []){
        this.content = [], this.indent = 0, this && (this.args = e);
    }
    indented(e) {
        this.indent += 1, e(this), this.indent -= 1;
    }
    write(e) {
        if ("function" == typeof e) {
            e(this, {
                execution: "sync"
            }), e(this, {
                execution: "async"
            });
            return;
        }
        let t = e.split("\n").filter((e)=>e), r = Math.min(...t.map((e)=>e.length - e.trimStart().length));
        for (let e of t.map((e)=>e.slice(r)).map((e)=>" ".repeat(2 * this.indent) + e))this.content.push(e);
    }
    compile() {
        return Function(...this?.args, [
            ...(this?.content ?? [
                ""
            ]).map((e)=>`  ${e}`)
        ].join("\n"));
    }
}
let te = (e)=>(t, r, n)=>{
        let i = n ? {
            ...n,
            async: !1
        } : {
            async: !1
        }, o = t._zod.run({
            value: r,
            issues: []
        }, i);
        if (o instanceof Promise) throw new O();
        return o.issues.length ? {
            success: !1,
            error: new (e ?? ei)(o.issues.map((e)=>Q(e, i, S())))
        } : {
            success: !0,
            data: o.value
        };
    }, tt = te(eo), tr = (e)=>async (t, r, n)=>{
        let i = n ? Object.assign(n, {
            async: !0
        }) : {
            async: !0
        }, o = t._zod.run({
            value: r,
            issues: []
        }, i);
        return o instanceof Promise && (o = await o), o.issues.length ? {
            success: !1,
            error: new e(o.issues.map((e)=>Q(e, i, S())))
        } : {
            success: !0,
            data: o.value
        };
    }, tn = tr(eo), ti = {
    major: 4,
    minor: 0,
    patch: 17
}, to = x("$ZodType", (e, t)=>{
    var r;
    e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = ti;
    let n = [
        ...e._zod.def.checks ?? []
    ];
    for (let t of (e._zod.traits.has("$ZodCheck") && n.unshift(e), n))for (let r of t._zod.onattach)r(e);
    if (0 === n.length) (r = e._zod).deferred ?? (r.deferred = []), e._zod.deferred?.push(()=>{
        e._zod.run = e._zod.parse;
    });
    else {
        let t = (e, t, r)=>{
            let n, i = Y(e);
            for (let o of t){
                if (o._zod.def.when) {
                    if (!o._zod.def.when(e)) continue;
                } else if (i) continue;
                let t = e.issues.length, a = o._zod.check(e);
                if (a instanceof Promise && r?.async === !1) throw new O();
                if (n || a instanceof Promise) n = (n ?? Promise.resolve()).then(async ()=>{
                    await a, e.issues.length !== t && (i || (i = Y(e, t)));
                });
                else {
                    if (e.issues.length === t) continue;
                    i || (i = Y(e, t));
                }
            }
            return n ? n.then(()=>e) : e;
        };
        e._zod.run = (r, i)=>{
            let o = e._zod.parse(r, i);
            if (o instanceof Promise) {
                if (!1 === i.async) throw new O();
                return o.then((e)=>t(e, n, i));
            }
            return t(o, n, i);
        };
    }
    e["~standard"] = {
        validate: (t)=>{
            try {
                let r = tt(e, t);
                return r.success ? {
                    value: r.data
                } : {
                    issues: r.error?.issues
                };
            } catch (r) {
                return tn(e, t).then((e)=>e.success ? {
                        value: e.data
                    } : {
                        issues: e.error?.issues
                    });
            }
        },
        vendor: "zod",
        version: 1
    };
}), ta = x("$ZodString", (e, t)=>{
    var r;
    let n;
    to.init(e, t), e._zod.pattern = [
        ...e?._zod.bag?.patterns ?? []
    ].pop() ?? (n = (r = e._zod.bag) ? `[\\s\\S]{${r?.minimum ?? 0},${r?.maximum ?? ""}}` : "[\\s\\S]*", RegExp(`^${n}$`)), e._zod.parse = (r, n)=>{
        if (t.coerce) try {
            r.value = String(r.value);
        } catch (e) {}
        return "string" == typeof r.value || r.issues.push({
            expected: "string",
            code: "invalid_type",
            input: r.value,
            inst: e
        }), r;
    };
}), ts = x("$ZodStringFormat", (e, t)=>{
    e1.init(e, t), ta.init(e, t);
}), tl = x("$ZodGUID", (e, t)=>{
    t.pattern ?? (t.pattern = e_), ts.init(e, t);
}), tu = x("$ZodUUID", (e, t)=>{
    if (t.version) {
        let e = {
            v1: 1,
            v2: 2,
            v3: 3,
            v4: 4,
            v5: 5,
            v6: 6,
            v7: 7,
            v8: 8
        }[t.version];
        if (void 0 === e) throw Error(`Invalid UUID version: "${t.version}"`);
        t.pattern ?? (t.pattern = ex(e));
    } else t.pattern ?? (t.pattern = ex());
    ts.init(e, t);
}), tc = x("$ZodEmail", (e, t)=>{
    t.pattern ?? (t.pattern = eO), ts.init(e, t);
}), td = x("$ZodURL", (e, t)=>{
    ts.init(e, t), e._zod.check = (r)=>{
        try {
            let n = r.value.trim(), i = new URL(n);
            t.hostname && (t.hostname.lastIndex = 0, t.hostname.test(i.hostname) || r.issues.push({
                code: "invalid_format",
                format: "url",
                note: "Invalid hostname",
                pattern: eN.source,
                input: r.value,
                inst: e,
                continue: !t.abort
            })), t.protocol && (t.protocol.lastIndex = 0, t.protocol.test(i.protocol.endsWith(":") ? i.protocol.slice(0, -1) : i.protocol) || r.issues.push({
                code: "invalid_format",
                format: "url",
                note: "Invalid protocol",
                pattern: t.protocol.source,
                input: r.value,
                inst: e,
                continue: !t.abort
            })), t.normalize ? r.value = i.href : r.value = n;
            return;
        } catch (n) {
            r.issues.push({
                code: "invalid_format",
                format: "url",
                input: r.value,
                inst: e,
                continue: !t.abort
            });
        }
    };
}), th = x("$ZodEmoji", (e, t)=>{
    t.pattern ?? (t.pattern = RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), ts.init(e, t);
}), tf = x("$ZodNanoID", (e, t)=>{
    t.pattern ?? (t.pattern = eb), ts.init(e, t);
}), tp = x("$ZodCUID", (e, t)=>{
    t.pattern ?? (t.pattern = ep), ts.init(e, t);
}), tm = x("$ZodCUID2", (e, t)=>{
    t.pattern ?? (t.pattern = em), ts.init(e, t);
}), tg = x("$ZodULID", (e, t)=>{
    t.pattern ?? (t.pattern = eg), ts.init(e, t);
}), tv = x("$ZodXID", (e, t)=>{
    t.pattern ?? (t.pattern = ev), ts.init(e, t);
}), ty = x("$ZodKSUID", (e, t)=>{
    t.pattern ?? (t.pattern = ey), ts.init(e, t);
}), tb = x("$ZodISODateTime", (e, t)=>{
    let r, n, i;
    t.pattern ?? (r = eA({
        precision: t.precision
    }), n = [
        "Z"
    ], t.local && n.push(""), t.offset && n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)"), i = `${r}(?:${n.join("|")})`, t.pattern = RegExp(`^${e$}T(?:${i})$`)), ts.init(e, t);
}), tw = x("$ZodISODate", (e, t)=>{
    t.pattern ?? (t.pattern = eT), ts.init(e, t);
}), t_ = x("$ZodISOTime", (e, t)=>{
    t.pattern ?? (t.pattern = RegExp(`^${eA(t)}$`)), ts.init(e, t);
}), tx = x("$ZodISODuration", (e, t)=>{
    t.pattern ?? (t.pattern = ew), ts.init(e, t);
}), tO = x("$ZodIPv4", (e, t)=>{
    t.pattern ?? (t.pattern = ek), ts.init(e, t), e._zod.onattach.push((e)=>{
        e._zod.bag.format = "ipv4";
    });
}), tk = x("$ZodIPv6", (e, t)=>{
    t.pattern ?? (t.pattern = eS), ts.init(e, t), e._zod.onattach.push((e)=>{
        e._zod.bag.format = "ipv6";
    }), e._zod.check = (r)=>{
        try {
            new URL(`http://[${r.value}]`);
        } catch  {
            r.issues.push({
                code: "invalid_format",
                format: "ipv6",
                input: r.value,
                inst: e,
                continue: !t.abort
            });
        }
    };
}), tS = x("$ZodCIDRv4", (e, t)=>{
    t.pattern ?? (t.pattern = eP), ts.init(e, t);
}), tP = x("$ZodCIDRv6", (e, t)=>{
    t.pattern ?? (t.pattern = eI), ts.init(e, t), e._zod.check = (r)=>{
        let [n, i] = r.value.split("/");
        try {
            if (!i) throw Error();
            let e = Number(i);
            if (`${e}` !== i || e < 0 || e > 128) throw Error();
            new URL(`http://[${n}]`);
        } catch  {
            r.issues.push({
                code: "invalid_format",
                format: "cidrv6",
                input: r.value,
                inst: e,
                continue: !t.abort
            });
        }
    };
});
function tI(e) {
    if ("" === e) return !0;
    if (e.length % 4 != 0) return !1;
    try {
        return atob(e), !0;
    } catch  {
        return !1;
    }
}
let tE = x("$ZodBase64", (e, t)=>{
    t.pattern ?? (t.pattern = eE), ts.init(e, t), e._zod.onattach.push((e)=>{
        e._zod.bag.contentEncoding = "base64";
    }), e._zod.check = (r)=>{
        tI(r.value) || r.issues.push({
            code: "invalid_format",
            format: "base64",
            input: r.value,
            inst: e,
            continue: !t.abort
        });
    };
}), tz = x("$ZodBase64URL", (e, t)=>{
    t.pattern ?? (t.pattern = ez), ts.init(e, t), e._zod.onattach.push((e)=>{
        e._zod.bag.contentEncoding = "base64url";
    }), e._zod.check = (r)=>{
        !function(e) {
            if (!ez.test(e)) return !1;
            let t = e.replace(/[-_]/g, (e)=>"-" === e ? "+" : "/");
            return tI(t.padEnd(4 * Math.ceil(t.length / 4), "="));
        }(r.value) && r.issues.push({
            code: "invalid_format",
            format: "base64url",
            input: r.value,
            inst: e,
            continue: !t.abort
        });
    };
}), tN = x("$ZodE164", (e, t)=>{
    t.pattern ?? (t.pattern = ej), ts.init(e, t);
}), tj = x("$ZodJWT", (e, t)=>{
    ts.init(e, t), e._zod.check = (r)=>{
        !function(e, t = null) {
            try {
                let r = e.split(".");
                if (3 !== r.length) return !1;
                let [n] = r;
                if (!n) return !1;
                let i = JSON.parse(atob(n));
                if ("typ" in i && i?.typ !== "JWT" || !i.alg || t && (!("alg" in i) || i.alg !== t)) return !1;
                return !0;
            } catch  {
                return !1;
            }
        }(r.value, t.alg) && r.issues.push({
            code: "invalid_format",
            format: "jwt",
            input: r.value,
            inst: e,
            continue: !t.abort
        });
    };
}), t$ = ((e, t)=>{
    ts.init(e, t), e._zod.check = (r)=>{
        t.fn(r.value) || r.issues.push({
            code: "invalid_format",
            format: t.format,
            input: r.value,
            inst: e,
            continue: !t.abort
        });
    };
}, x("$ZodNumber", (e, t)=>{
    to.init(e, t), e._zod.pattern = e._zod.bag.pattern ?? eM, e._zod.parse = (r, n)=>{
        if (t.coerce) try {
            r.value = Number(r.value);
        } catch (e) {}
        let i = r.value;
        if ("number" == typeof i && !Number.isNaN(i) && Number.isFinite(i)) return r;
        let o = "number" == typeof i ? Number.isNaN(i) ? "NaN" : Number.isFinite(i) ? void 0 : "Infinity" : void 0;
        return r.issues.push({
            expected: "number",
            code: "invalid_type",
            input: i,
            inst: e,
            ...o ? {
                received: o
            } : {}
        }), r;
    };
})), tT = x("$ZodNumber", (e, t)=>{
    eK.init(e, t), t$.init(e, t);
}), tA = x("$ZodBoolean", (e, t)=>{
    to.init(e, t), e._zod.pattern = eB, e._zod.parse = (r, n)=>{
        if (t.coerce) try {
            r.value = !!r.value;
        } catch (e) {}
        let i = r.value;
        return "boolean" == typeof i || r.issues.push({
            expected: "boolean",
            code: "invalid_type",
            input: i,
            inst: e
        }), r;
    };
}), tD = x("$ZodBigInt", (e, t)=>{
    to.init(e, t), e._zod.pattern = eD, e._zod.parse = (r, n)=>{
        if (t.coerce) try {
            r.value = BigInt(r.value);
        } catch (e) {}
        return "bigint" == typeof r.value || r.issues.push({
            expected: "bigint",
            code: "invalid_type",
            input: r.value,
            inst: e
        }), r;
    };
}), tC = ((e, t)=>{
    eG.init(e, t), tD.init(e, t);
}, x("$ZodAny", (e, t)=>{
    to.init(e, t), e._zod.parse = (e)=>e;
})), tM = x("$ZodUnknown", (e, t)=>{
    to.init(e, t), e._zod.parse = (e)=>e;
}), tB = x("$ZodNever", (e, t)=>{
    to.init(e, t), e._zod.parse = (t, r)=>(t.issues.push({
            expected: "never",
            code: "invalid_type",
            input: t.value,
            inst: e
        }), t);
});
function tF(e, t, r) {
    e.issues.length && t.issues.push(...J(r, e.issues)), t.value[r] = e.value;
}
(e, t)=>{
    to.init(e, t), e._zod.parse = (t, r)=>{
        let n = t.value;
        return void 0 === n || t.issues.push({
            expected: "void",
            code: "invalid_type",
            input: n,
            inst: e
        }), t;
    };
}, (e, t)=>{
    to.init(e, t), e._zod.parse = (r, n)=>{
        if (t.coerce) try {
            r.value = new Date(r.value);
        } catch (e) {}
        let i = r.value, o = i instanceof Date;
        return o && !Number.isNaN(i.getTime()) || r.issues.push({
            expected: "date",
            code: "invalid_type",
            input: i,
            ...o ? {
                received: "Invalid Date"
            } : {},
            inst: e
        }), r;
    };
};
let tL = x("$ZodArray", (e, t)=>{
    to.init(e, t), e._zod.parse = (r, n)=>{
        let i = r.value;
        if (!Array.isArray(i)) return r.issues.push({
            expected: "array",
            code: "invalid_type",
            input: i,
            inst: e
        }), r;
        r.value = Array(i.length);
        let o = [];
        for(let e = 0; e < i.length; e++){
            let a = i[e], s = t.element._zod.run({
                value: a,
                issues: []
            }, n);
            s instanceof Promise ? o.push(s.then((t)=>tF(t, r, e))) : tF(s, r, e);
        }
        return o.length ? Promise.all(o).then(()=>r) : r;
    };
});
function tZ(e, t, r, n) {
    e.issues.length && t.issues.push(...J(r, e.issues)), void 0 === e.value ? r in n && (t.value[r] = void 0) : t.value[r] = e.value;
}
let tR = x("$ZodObject", (e, t)=>{
    let r, n;
    to.init(e, t);
    let i = E(()=>{
        var e;
        let r = Object.keys(t.shape);
        for (let e of r)if (!t.shape[e]._zod.traits.has("$ZodType")) throw Error(`Invalid element at key "${e}": expected a Zod schema`);
        let n = Object.keys(e = t.shape).filter((t)=>"optional" === e[t]._zod.optin && "optional" === e[t]._zod.optout);
        return {
            shape: t.shape,
            keys: r,
            keySet: new Set(r),
            numKeys: r.length,
            optionalKeys: new Set(n)
        };
    });
    $(e._zod, "propValues", ()=>{
        let e = t.shape, r = {};
        for(let t in e){
            let n = e[t]._zod;
            if (n.values) for (let e of (r[t] ?? (r[t] = new Set()), n.values))r[t].add(e);
        }
        return r;
    });
    let o = !k.jitless, a = o && F.value, s = t.catchall;
    e._zod.parse = (l, u)=>{
        n ?? (n = i.value);
        let c = l.value;
        if (!B(c)) return l.issues.push({
            expected: "object",
            code: "invalid_type",
            input: c,
            inst: e
        }), l;
        let d = [];
        if (o && a && u?.async === !1 && !0 !== u.jitless) r || (r = ((e)=>{
            let t = new e9([
                "shape",
                "payload",
                "ctx"
            ]), r = i.value, n = (e)=>{
                let t = C(e);
                return `shape[${t}]._zod.run({ value: input[${t}], issues: [] }, ctx)`;
            };
            t.write("const input = payload.value;");
            let o = Object.create(null), a = 0;
            for (let e of r.keys)o[e] = `key_${a++}`;
            for (let e of (t.write("const newResult = {}"), r.keys)){
                let r = o[e], i = C(e);
                t.write(`const ${r} = ${n(e)};`), t.write(`
        if (${r}.issues.length) {
          payload.issues = payload.issues.concat(${r}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${i}, ...iss.path] : [${i}]
          })));
        }
        
        if (${r}.value === undefined) {
          if (${i} in input) {
            newResult[${i}] = undefined;
          }
        } else {
          newResult[${i}] = ${r}.value;
        }
      `);
            }
            t.write("payload.value = newResult;"), t.write("return payload;");
            let s = t.compile();
            return (t, r)=>s(e, t, r);
        })(t.shape)), l = r(l, u);
        else {
            l.value = {};
            let e = n.shape;
            for (let t of n.keys){
                let r = e[t]._zod.run({
                    value: c[t],
                    issues: []
                }, u);
                r instanceof Promise ? d.push(r.then((e)=>tZ(e, l, t, c))) : tZ(r, l, t, c);
            }
        }
        if (!s) return d.length ? Promise.all(d).then(()=>l) : l;
        let h = [], f = n.keySet, p = s._zod, m = p.def.type;
        for (let e of Object.keys(c)){
            if (f.has(e)) continue;
            if ("never" === m) {
                h.push(e);
                continue;
            }
            let t = p.run({
                value: c[e],
                issues: []
            }, u);
            t instanceof Promise ? d.push(t.then((t)=>tZ(t, l, e, c))) : tZ(t, l, e, c);
        }
        return (h.length && l.issues.push({
            code: "unrecognized_keys",
            keys: h,
            input: c,
            inst: e
        }), d.length) ? Promise.all(d).then(()=>l) : l;
    };
});
function tU(e, t, r, n) {
    for (let r of e)if (0 === r.issues.length) return t.value = r.value, t;
    let i = e.filter((e)=>!Y(e));
    return 1 === i.length ? (t.value = i[0].value, i[0]) : (t.issues.push({
        code: "invalid_union",
        input: t.value,
        inst: r,
        errors: e.map((e)=>e.issues.map((e)=>Q(e, n, S())))
    }), t);
}
let tq = x("$ZodUnion", (e, t)=>{
    to.init(e, t), $(e._zod, "optin", ()=>t.options.some((e)=>"optional" === e._zod.optin) ? "optional" : void 0), $(e._zod, "optout", ()=>t.options.some((e)=>"optional" === e._zod.optout) ? "optional" : void 0), $(e._zod, "values", ()=>{
        if (t.options.every((e)=>e._zod.values)) return new Set(t.options.flatMap((e)=>Array.from(e._zod.values)));
    }), $(e._zod, "pattern", ()=>{
        if (t.options.every((e)=>e._zod.pattern)) {
            let e = t.options.map((e)=>e._zod.pattern);
            return RegExp(`^(${e.map((e)=>N(e.source)).join("|")})$`);
        }
    });
    let r = 1 === t.options.length, n = t.options[0]._zod.run;
    e._zod.parse = (i, o)=>{
        if (r) return n(i, o);
        let a = !1, s = [];
        for (let e of t.options){
            let t = e._zod.run({
                value: i.value,
                issues: []
            }, o);
            if (t instanceof Promise) s.push(t), a = !0;
            else {
                if (0 === t.issues.length) return t;
                s.push(t);
            }
        }
        return a ? Promise.all(s).then((t)=>tU(t, i, e, o)) : tU(s, i, e, o);
    };
}), tV = ((e, t)=>{
    tq.init(e, t);
    let r = e._zod.parse;
    $(e._zod, "propValues", ()=>{
        let e = {};
        for (let r of t.options){
            let n = r._zod.propValues;
            if (!n || 0 === Object.keys(n).length) throw Error(`Invalid discriminated union option at index "${t.options.indexOf(r)}"`);
            for (let [t, r] of Object.entries(n))for (let n of (e[t] || (e[t] = new Set()), r))e[t].add(n);
        }
        return e;
    });
    let n = E(()=>{
        let e = t.options, r = new Map();
        for (let n of e){
            let e = n._zod.propValues?.[t.discriminator];
            if (!e || 0 === e.size) throw Error(`Invalid discriminated union option at index "${t.options.indexOf(n)}"`);
            for (let t of e){
                if (r.has(t)) throw Error(`Duplicate discriminator value "${String(t)}"`);
                r.set(t, n);
            }
        }
        return r;
    });
    e._zod.parse = (i, o)=>{
        let a = i.value;
        if (!B(a)) return i.issues.push({
            code: "invalid_type",
            expected: "object",
            input: a,
            inst: e
        }), i;
        let s = n.value.get(a?.[t.discriminator]);
        return s ? s._zod.run(i, o) : t.unionFallback ? r(i, o) : (i.issues.push({
            code: "invalid_union",
            errors: [],
            note: "No matching discriminator",
            discriminator: t.discriminator,
            input: a,
            path: [
                t.discriminator
            ],
            inst: e
        }), i);
    };
}, x("$ZodIntersection", (e, t)=>{
    to.init(e, t), e._zod.parse = (e, r)=>{
        let n = e.value, i = t.left._zod.run({
            value: n,
            issues: []
        }, r), o = t.right._zod.run({
            value: n,
            issues: []
        }, r);
        return i instanceof Promise || o instanceof Promise ? Promise.all([
            i,
            o
        ]).then(([t, r])=>tH(e, t, r)) : tH(e, i, o);
    };
}));
function tH(e, t, r) {
    if (t.issues.length && e.issues.push(...t.issues), r.issues.length && e.issues.push(...r.issues), Y(e)) return e;
    let n = function e(t, r) {
        if (t === r || t instanceof Date && r instanceof Date && +t == +r) return {
            valid: !0,
            data: t
        };
        if (L(t) && L(r)) {
            let n = Object.keys(r), i = Object.keys(t).filter((e)=>-1 !== n.indexOf(e)), o = {
                ...t,
                ...r
            };
            for (let n of i){
                let i = e(t[n], r[n]);
                if (!i.valid) return {
                    valid: !1,
                    mergeErrorPath: [
                        n,
                        ...i.mergeErrorPath
                    ]
                };
                o[n] = i.data;
            }
            return {
                valid: !0,
                data: o
            };
        }
        if (Array.isArray(t) && Array.isArray(r)) {
            if (t.length !== r.length) return {
                valid: !1,
                mergeErrorPath: []
            };
            let n = [];
            for(let i = 0; i < t.length; i++){
                let o = e(t[i], r[i]);
                if (!o.valid) return {
                    valid: !1,
                    mergeErrorPath: [
                        i,
                        ...o.mergeErrorPath
                    ]
                };
                n.push(o.data);
            }
            return {
                valid: !0,
                data: n
            };
        }
        return {
            valid: !1,
            mergeErrorPath: []
        };
    }(t.value, r.value);
    if (!n.valid) throw Error(`Unmergable intersection. Error path: ${JSON.stringify(n.mergeErrorPath)}`);
    return e.value = n.data, e;
}
function tW(e, t, r) {
    e.issues.length && t.issues.push(...J(r, e.issues)), t.value[r] = e.value;
}
(e, t)=>{
    to.init(e, t);
    let r = t.items, n = r.length - [
        ...r
    ].reverse().findIndex((e)=>"optional" !== e._zod.optin);
    e._zod.parse = (i, o)=>{
        let a = i.value;
        if (!Array.isArray(a)) return i.issues.push({
            input: a,
            inst: e,
            expected: "tuple",
            code: "invalid_type"
        }), i;
        i.value = [];
        let s = [];
        if (!t.rest) {
            let t = a.length > r.length, o = a.length < n - 1;
            if (t || o) return i.issues.push({
                ...t ? {
                    code: "too_big",
                    maximum: r.length
                } : {
                    code: "too_small",
                    minimum: r.length
                },
                input: a,
                inst: e,
                origin: "array"
            }), i;
        }
        let l = -1;
        for (let e of r){
            if (++l >= a.length && l >= n) continue;
            let t = e._zod.run({
                value: a[l],
                issues: []
            }, o);
            t instanceof Promise ? s.push(t.then((e)=>tW(e, i, l))) : tW(t, i, l);
        }
        if (t.rest) for (let e of a.slice(r.length)){
            l++;
            let r = t.rest._zod.run({
                value: e,
                issues: []
            }, o);
            r instanceof Promise ? s.push(r.then((e)=>tW(e, i, l))) : tW(r, i, l);
        }
        return s.length ? Promise.all(s).then(()=>i) : i;
    };
};
let tK = x("$ZodRecord", (e, t)=>{
    to.init(e, t), e._zod.parse = (r, n)=>{
        let i = r.value;
        if (!L(i)) return r.issues.push({
            expected: "record",
            code: "invalid_type",
            input: i,
            inst: e
        }), r;
        let o = [];
        if (t.keyType._zod.values) {
            let a, s = t.keyType._zod.values;
            for (let e of (r.value = {}, s))if ("string" == typeof e || "number" == typeof e || "symbol" == typeof e) {
                let a = t.valueType._zod.run({
                    value: i[e],
                    issues: []
                }, n);
                a instanceof Promise ? o.push(a.then((t)=>{
                    t.issues.length && r.issues.push(...J(e, t.issues)), r.value[e] = t.value;
                })) : (a.issues.length && r.issues.push(...J(e, a.issues)), r.value[e] = a.value);
            }
            for(let e in i)s.has(e) || (a = a ?? []).push(e);
            a && a.length > 0 && r.issues.push({
                code: "unrecognized_keys",
                input: i,
                inst: e,
                keys: a
            });
        } else for (let a of (r.value = {}, Reflect.ownKeys(i))){
            if ("__proto__" === a) continue;
            let s = t.keyType._zod.run({
                value: a,
                issues: []
            }, n);
            if (s instanceof Promise) throw Error("Async schemas not supported in object keys currently");
            if (s.issues.length) {
                r.issues.push({
                    code: "invalid_key",
                    origin: "record",
                    issues: s.issues.map((e)=>Q(e, n, S())),
                    input: a,
                    path: [
                        a
                    ],
                    inst: e
                }), r.value[s.value] = s.value;
                continue;
            }
            let l = t.valueType._zod.run({
                value: i[a],
                issues: []
            }, n);
            l instanceof Promise ? o.push(l.then((e)=>{
                e.issues.length && r.issues.push(...J(a, e.issues)), r.value[s.value] = e.value;
            })) : (l.issues.length && r.issues.push(...J(a, l.issues)), r.value[s.value] = l.value);
        }
        return o.length ? Promise.all(o).then(()=>r) : r;
    };
});
function tG(e, t, r, n, i, o, a) {
    e.issues.length && (R.has(typeof n) ? r.issues.push(...J(n, e.issues)) : r.issues.push({
        code: "invalid_key",
        origin: "map",
        input: i,
        inst: o,
        issues: e.issues.map((e)=>Q(e, a, S()))
    })), t.issues.length && (R.has(typeof n) ? r.issues.push(...J(n, t.issues)) : r.issues.push({
        origin: "map",
        code: "invalid_element",
        input: i,
        inst: o,
        key: n,
        issues: t.issues.map((e)=>Q(e, a, S()))
    })), r.value.set(e.value, t.value);
}
function tY(e, t) {
    e.issues.length && t.issues.push(...e.issues), t.value.add(e.value);
}
(e, t)=>{
    to.init(e, t), e._zod.parse = (r, n)=>{
        let i = r.value;
        if (!(i instanceof Map)) return r.issues.push({
            expected: "map",
            code: "invalid_type",
            input: i,
            inst: e
        }), r;
        let o = [];
        for (let [a, s] of (r.value = new Map(), i)){
            let l = t.keyType._zod.run({
                value: a,
                issues: []
            }, n), u = t.valueType._zod.run({
                value: s,
                issues: []
            }, n);
            l instanceof Promise || u instanceof Promise ? o.push(Promise.all([
                l,
                u
            ]).then(([t, o])=>{
                tG(t, o, r, a, i, e, n);
            })) : tG(l, u, r, a, i, e, n);
        }
        return o.length ? Promise.all(o).then(()=>r) : r;
    };
}, (e, t)=>{
    to.init(e, t), e._zod.parse = (r, n)=>{
        let i = r.value;
        if (!(i instanceof Set)) return r.issues.push({
            input: i,
            inst: e,
            expected: "set",
            code: "invalid_type"
        }), r;
        let o = [];
        for (let e of (r.value = new Set(), i)){
            let i = t.valueType._zod.run({
                value: e,
                issues: []
            }, n);
            i instanceof Promise ? o.push(i.then((e)=>tY(e, r))) : tY(i, r);
        }
        return o.length ? Promise.all(o).then(()=>r) : r;
    };
};
let tJ = x("$ZodEnum", (e, t)=>{
    var r;
    let n;
    to.init(e, t);
    let i = (n = Object.values(r = t.entries).filter((e)=>"number" == typeof e), Object.entries(r).filter(([e, t])=>-1 === n.indexOf(+e)).map(([e, t])=>t)), o = new Set(i);
    e._zod.values = o, e._zod.pattern = RegExp(`^(${i.filter((e)=>R.has(typeof e)).map((e)=>"string" == typeof e ? q(e) : e.toString()).join("|")})$`), e._zod.parse = (t, r)=>{
        let n = t.value;
        return o.has(n) || t.issues.push({
            code: "invalid_value",
            values: i,
            input: n,
            inst: e
        }), t;
    };
}), tX = x("$ZodLiteral", (e, t)=>{
    if (to.init(e, t), 0 === t.values.length) throw Error("Cannot create literal schema with no valid values");
    e._zod.values = new Set(t.values), e._zod.pattern = RegExp(`^(${t.values.map((e)=>"string" == typeof e ? q(e) : e ? q(e.toString()) : String(e)).join("|")})$`), e._zod.parse = (r, n)=>{
        let i = r.value;
        return e._zod.values.has(i) || r.issues.push({
            code: "invalid_value",
            values: t.values,
            input: i,
            inst: e
        }), r;
    };
}), tQ = ((e, t)=>{
    to.init(e, t), e._zod.parse = (t, r)=>{
        let n = t.value;
        return n instanceof File || t.issues.push({
            expected: "file",
            code: "invalid_type",
            input: n,
            inst: e
        }), t;
    };
}, x("$ZodTransform", (e, t)=>{
    to.init(e, t), e._zod.parse = (e, r)=>{
        let n = t.transform(e.value, e);
        if (r.async) return (n instanceof Promise ? n : Promise.resolve(n)).then((t)=>(e.value = t, e));
        if (n instanceof Promise) throw new O();
        return e.value = n, e;
    };
}));
function t0(e, t) {
    return e.issues.length && void 0 === t ? {
        issues: [],
        value: void 0
    } : e;
}
let t1 = x("$ZodOptional", (e, t)=>{
    to.init(e, t), e._zod.optin = "optional", e._zod.optout = "optional", $(e._zod, "values", ()=>t.innerType._zod.values ? new Set([
            ...t.innerType._zod.values,
            void 0
        ]) : void 0), $(e._zod, "pattern", ()=>{
        let e = t.innerType._zod.pattern;
        return e ? RegExp(`^(${N(e.source)})?$`) : void 0;
    }), e._zod.parse = (e, r)=>{
        if ("optional" === t.innerType._zod.optin) {
            let n = t.innerType._zod.run(e, r);
            return n instanceof Promise ? n.then((t)=>t0(t, e.value)) : t0(n, e.value);
        }
        return void 0 === e.value ? e : t.innerType._zod.run(e, r);
    };
}), t2 = x("$ZodNullable", (e, t)=>{
    to.init(e, t), $(e._zod, "optin", ()=>t.innerType._zod.optin), $(e._zod, "optout", ()=>t.innerType._zod.optout), $(e._zod, "pattern", ()=>{
        let e = t.innerType._zod.pattern;
        return e ? RegExp(`^(${N(e.source)}|null)$`) : void 0;
    }), $(e._zod, "values", ()=>t.innerType._zod.values ? new Set([
            ...t.innerType._zod.values,
            null
        ]) : void 0), e._zod.parse = (e, r)=>null === e.value ? e : t.innerType._zod.run(e, r);
}), t3 = x("$ZodDefault", (e, t)=>{
    to.init(e, t), e._zod.optin = "optional", $(e._zod, "values", ()=>t.innerType._zod.values), e._zod.parse = (e, r)=>{
        if (void 0 === e.value) return e.value = t.defaultValue, e;
        let n = t.innerType._zod.run(e, r);
        return n instanceof Promise ? n.then((e)=>t4(e, t)) : t4(n, t);
    };
});
function t4(e, t) {
    return void 0 === e.value && (e.value = t.defaultValue), e;
}
let t6 = x("$ZodPrefault", (e, t)=>{
    to.init(e, t), e._zod.optin = "optional", $(e._zod, "values", ()=>t.innerType._zod.values), e._zod.parse = (e, r)=>(void 0 === e.value && (e.value = t.defaultValue), t.innerType._zod.run(e, r));
}), t5 = x("$ZodNonOptional", (e, t)=>{
    to.init(e, t), $(e._zod, "values", ()=>{
        let e = t.innerType._zod.values;
        return e ? new Set([
            ...e
        ].filter((e)=>void 0 !== e)) : void 0;
    }), e._zod.parse = (r, n)=>{
        let i = t.innerType._zod.run(r, n);
        return i instanceof Promise ? i.then((t)=>t8(t, e)) : t8(i, e);
    };
});
function t8(e, t) {
    return e.issues.length || void 0 !== e.value || e.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: e.value,
        inst: t
    }), e;
}
(e, t)=>{
    to.init(e, t), e._zod.parse = (e, r)=>{
        let n = t.innerType._zod.run(e, r);
        return n instanceof Promise ? n.then((t)=>(e.value = 0 === t.issues.length, e)) : (e.value = 0 === n.issues.length, e);
    };
};
let t7 = x("$ZodCatch", (e, t)=>{
    to.init(e, t), $(e._zod, "optin", ()=>t.innerType._zod.optin), $(e._zod, "optout", ()=>t.innerType._zod.optout), $(e._zod, "values", ()=>t.innerType._zod.values), e._zod.parse = (e, r)=>{
        let n = t.innerType._zod.run(e, r);
        return n instanceof Promise ? n.then((n)=>(e.value = n.value, n.issues.length && (e.value = t.catchValue({
                ...e,
                error: {
                    issues: n.issues.map((e)=>Q(e, r, S()))
                },
                input: e.value
            }), e.issues = []), e)) : (e.value = n.value, n.issues.length && (e.value = t.catchValue({
            ...e,
            error: {
                issues: n.issues.map((e)=>Q(e, r, S()))
            },
            input: e.value
        }), e.issues = []), e);
    };
}), t9 = ((e, t)=>{
    to.init(e, t), e._zod.parse = (t, r)=>("number" == typeof t.value && Number.isNaN(t.value) || t.issues.push({
            input: t.value,
            inst: e,
            expected: "nan",
            code: "invalid_type"
        }), t);
}, x("$ZodPipe", (e, t)=>{
    to.init(e, t), $(e._zod, "values", ()=>t.in._zod.values), $(e._zod, "optin", ()=>t.in._zod.optin), $(e._zod, "optout", ()=>t.out._zod.optout), $(e._zod, "propValues", ()=>t.in._zod.propValues), e._zod.parse = (e, r)=>{
        let n = t.in._zod.run(e, r);
        return n instanceof Promise ? n.then((e)=>re(e, t, r)) : re(n, t, r);
    };
}));
function re(e, t, r) {
    return e.issues.length ? e : t.out._zod.run({
        value: e.value,
        issues: e.issues
    }, r);
}
let rt = x("$ZodReadonly", (e, t)=>{
    to.init(e, t), $(e._zod, "propValues", ()=>t.innerType._zod.propValues), $(e._zod, "values", ()=>t.innerType._zod.values), $(e._zod, "optin", ()=>t.innerType._zod.optin), $(e._zod, "optout", ()=>t.innerType._zod.optout), e._zod.parse = (e, r)=>{
        let n = t.innerType._zod.run(e, r);
        return n instanceof Promise ? n.then(rr) : rr(n);
    };
});
function rr(e) {
    return e.value = Object.freeze(e.value), e;
}
(e, t)=>{
    to.init(e, t);
    let r = [];
    for (let e of t.parts)if ("object" == typeof e && null !== e) {
        if (!e._zod.pattern) throw Error(`Invalid template literal part, no pattern found: ${[
            ...e._zod.traits
        ].shift()}`);
        let t = e._zod.pattern instanceof RegExp ? e._zod.pattern.source : e._zod.pattern;
        if (!t) throw Error(`Invalid template literal part: ${e._zod.traits}`);
        let n = +!!t.startsWith("^"), i = t.endsWith("$") ? t.length - 1 : t.length;
        r.push(t.slice(n, i));
    } else if (null === e || U.has(typeof e)) r.push(q(`${e}`));
    else throw Error(`Invalid template literal part: ${e}`);
    e._zod.pattern = RegExp(`^${r.join("")}$`), e._zod.parse = (r, n)=>("string" != typeof r.value ? r.issues.push({
            input: r.value,
            inst: e,
            expected: "template_literal",
            code: "invalid_type"
        }) : (e._zod.pattern.lastIndex = 0, e._zod.pattern.test(r.value) || r.issues.push({
            input: r.value,
            inst: e,
            code: "invalid_format",
            format: t.format ?? "template_literal",
            pattern: e._zod.pattern.source
        })), r);
}, (e, t)=>{
    to.init(e, t), $(e._zod, "innerType", ()=>t.getter()), $(e._zod, "pattern", ()=>e._zod.innerType._zod.pattern), $(e._zod, "propValues", ()=>e._zod.innerType._zod.propValues), $(e._zod, "optin", ()=>e._zod.innerType._zod.optin ?? void 0), $(e._zod, "optout", ()=>e._zod.innerType._zod.optout ?? void 0), e._zod.parse = (t, r)=>e._zod.innerType._zod.run(t, r);
};
let rn = x("$ZodCustom", (e, t)=>{
    eU.init(e, t), to.init(e, t), e._zod.parse = (e, t)=>e, e._zod.check = (r)=>{
        let n = r.value, i = t.fn(n);
        if (i instanceof Promise) return i.then((t)=>ri(t, r, n, e));
        ri(i, r, n, e);
    };
});
function ri(e, t, r, n) {
    if (!e) {
        let e = {
            code: "custom",
            input: r,
            inst: n,
            path: [
                ...n._zod.def.path ?? []
            ],
            continue: !n._zod.def.abort
        };
        n._zod.def.params && (e.params = n._zod.def.params), t.issues.push(er(e));
    }
}
Symbol("ZodOutput"), Symbol("ZodInput");
let ro = new class e {
    constructor(){
        this._map = new Map(), this._idmap = new Map();
    }
    add(e, ...t) {
        let r = t[0];
        if (this._map.set(e, r), r && "object" == typeof r && "id" in r) {
            if (this._idmap.has(r.id)) throw Error(`ID ${r.id} already exists in the registry`);
            this._idmap.set(r.id, e);
        }
        return this;
    }
    clear() {
        return this._map = new Map(), this._idmap = new Map(), this;
    }
    remove(e) {
        let t = this._map.get(e);
        return t && "object" == typeof t && "id" in t && this._idmap.delete(t.id), this._map.delete(e), this;
    }
    get(e) {
        let t = e._zod.parent;
        if (t) {
            let r = {
                ...this.get(t) ?? {}
            };
            delete r.id;
            let n = {
                ...r,
                ...this._map.get(e)
            };
            return Object.keys(n).length ? n : void 0;
        }
        return this._map.get(e);
    }
    has(e) {
        return this._map.has(e);
    }
}();
function ra(e, t) {
    return new e({
        type: "string",
        format: "guid",
        check: "string_format",
        abort: !1,
        ...H(t)
    });
}
function rs(e, t) {
    return new eV({
        check: "less_than",
        ...H(t),
        value: e,
        inclusive: !1
    });
}
function rl(e, t) {
    return new eV({
        check: "less_than",
        ...H(t),
        value: e,
        inclusive: !0
    });
}
function ru(e, t) {
    return new eH({
        check: "greater_than",
        ...H(t),
        value: e,
        inclusive: !1
    });
}
function rc(e, t) {
    return new eH({
        check: "greater_than",
        ...H(t),
        value: e,
        inclusive: !0
    });
}
function rd(e, t) {
    return new eW({
        check: "multiple_of",
        ...H(t),
        value: e
    });
}
function rh(e, t) {
    return new eX({
        check: "max_length",
        ...H(t),
        maximum: e
    });
}
function rf(e, t) {
    return new eQ({
        check: "min_length",
        ...H(t),
        minimum: e
    });
}
function rp(e, t) {
    return new e0({
        check: "length_equals",
        ...H(t),
        length: e
    });
}
function rm(e) {
    return new e7({
        check: "overwrite",
        tx: e
    });
}
let rg = x("ZodISODateTime", (e, t)=>{
    tb.init(e, t), rN.init(e, t);
}), rv = x("ZodISODate", (e, t)=>{
    tw.init(e, t), rN.init(e, t);
}), ry = x("ZodISOTime", (e, t)=>{
    t_.init(e, t), rN.init(e, t);
}), rb = x("ZodISODuration", (e, t)=>{
    tx.init(e, t), rN.init(e, t);
}), rw = (e, t)=>{
    ei.init(e, t), e.name = "ZodError", Object.defineProperties(e, {
        format: {
            value: (t)=>{
                let r, n, i;
                return r = t || function(e) {
                    return e.message;
                }, n = {
                    _errors: []
                }, (i = (e)=>{
                    for (let t of e.issues)if ("invalid_union" === t.code && t.errors.length) t.errors.map((e)=>i({
                            issues: e
                        }));
                    else if ("invalid_key" === t.code) i({
                        issues: t.issues
                    });
                    else if ("invalid_element" === t.code) i({
                        issues: t.issues
                    });
                    else if (0 === t.path.length) n._errors.push(r(t));
                    else {
                        let e = n, i = 0;
                        for(; i < t.path.length;){
                            let n = t.path[i];
                            i === t.path.length - 1 ? (e[n] = e[n] || {
                                _errors: []
                            }, e[n]._errors.push(r(t))) : e[n] = e[n] || {
                                _errors: []
                            }, e = e[n], i++;
                        }
                    }
                })(e), n;
            }
        },
        flatten: {
            value: (t)=>(function(e, t = (e)=>e.message) {
                    let r = {}, n = [];
                    for (let i of e.issues)i.path.length > 0 ? (r[i.path[0]] = r[i.path[0]] || [], r[i.path[0]].push(t(i))) : n.push(t(i));
                    return {
                        formErrors: n,
                        fieldErrors: r
                    };
                })(e, t)
        },
        addIssue: {
            value: (t)=>{
                e.issues.push(t), e.message = JSON.stringify(e.issues, I, 2);
            }
        },
        addIssues: {
            value: (t)=>{
                e.issues.push(...t), e.message = JSON.stringify(e.issues, I, 2);
            }
        },
        isEmpty: {
            get: ()=>0 === e.issues.length
        }
    });
};
x("ZodError", rw);
let r_ = x("ZodError", rw, {
    Parent: Error
}), rx = (e, t, r, n)=>{
    let i = r ? Object.assign(r, {
        async: !1
    }) : {
        async: !1
    }, o = e._zod.run({
        value: t,
        issues: []
    }, i);
    if (o instanceof Promise) throw new O();
    if (o.issues.length) {
        let e = new (n?.Err ?? r_)(o.issues.map((e)=>Q(e, i, S())));
        throw M(e, n?.callee), e;
    }
    return o.value;
}, rO = async (e, t, r, n)=>{
    let i = r ? Object.assign(r, {
        async: !0
    }) : {
        async: !0
    }, o = e._zod.run({
        value: t,
        issues: []
    }, i);
    if (o instanceof Promise && (o = await o), o.issues.length) {
        let e = new (n?.Err ?? r_)(o.issues.map((e)=>Q(e, i, S())));
        throw M(e, n?.callee), e;
    }
    return o.value;
}, rk = te(r_), rS = tr(r_), rP = x("ZodType", (e, t)=>(to.init(e, t), e.def = t, Object.defineProperty(e, "_def", {
        value: t
    }), e.check = (...r)=>e.clone({
            ...t,
            checks: [
                ...t.checks ?? [],
                ...r.map((e)=>"function" == typeof e ? {
                        _zod: {
                            check: e,
                            def: {
                                check: "custom"
                            },
                            onattach: []
                        }
                    } : e)
            ]
        }), e.clone = (t, r)=>V(e, t, r), e.brand = ()=>e, e.register = (t, r)=>(t.add(e, r), e), e.parse = (t, r)=>rx(e, t, r, {
            callee: e.parse
        }), e.safeParse = (t, r)=>rk(e, t, r), e.parseAsync = async (t, r)=>rO(e, t, r, {
            callee: e.parseAsync
        }), e.safeParseAsync = async (t, r)=>rS(e, t, r), e.spa = e.safeParseAsync, e.refine = (t, r)=>e.check(function(e, t = {}) {
            return new nO({
                type: "custom",
                check: "custom",
                fn: e,
                ...H(t)
            });
        }(t, r)), e.superRefine = (t)=>e.check(function(e) {
            var t;
            let r, n;
            return t = (t)=>(t.addIssue = (e)=>{
                    "string" == typeof e ? t.issues.push(er(e, t.value, r._zod.def)) : (e.fatal && (e.continue = !1), e.code ?? (e.code = "custom"), e.input ?? (e.input = t.value), e.inst ?? (e.inst = r), e.continue ?? (e.continue = !r._zod.def.abort), t.issues.push(er(e)));
                }, e(t.value, t)), (n = new eU({
                check: "custom",
                ...H(void 0)
            }))._zod.check = t, r = n;
        }(t)), e.overwrite = (t)=>e.check(rm(t)), e.optional = ()=>nf(e), e.nullable = ()=>nm(e), e.nullish = ()=>nf(nm(e)), e.nonoptional = (t)=>new ny({
            type: "nonoptional",
            innerType: e,
            ...H(t)
        }), e.array = ()=>r8(e), e.or = (t)=>nr([
            e,
            t
        ]), e.and = (t)=>new nn({
            type: "intersection",
            left: e,
            right: t
        }), e.transform = (t)=>n_(e, nd(t)), e.default = (t)=>{
        var r, n;
        return r = e, n = t, new ng({
            type: "default",
            innerType: r,
            get defaultValue () {
                return "function" == typeof n ? n() : Z(n);
            }
        });
    }, e.prefault = (t)=>{
        var r, n;
        return r = e, n = t, new nv({
            type: "prefault",
            innerType: r,
            get defaultValue () {
                return "function" == typeof n ? n() : Z(n);
            }
        });
    }, e.catch = (t)=>{
        var r;
        return new nb({
            type: "catch",
            innerType: e,
            catchValue: "function" == typeof (r = t) ? r : ()=>r
        });
    }, e.pipe = (t)=>n_(e, t), e.readonly = ()=>new nx({
            type: "readonly",
            innerType: e
        }), e.describe = (t)=>{
        let r = e.clone();
        return ro.add(r, {
            description: t
        }), r;
    }, Object.defineProperty(e, "description", {
        get: ()=>ro.get(e)?.description,
        configurable: !0
    }), e.meta = (...t)=>{
        if (0 === t.length) return ro.get(e);
        let r = e.clone();
        return ro.add(r, t[0]), r;
    }, e.isOptional = ()=>e.safeParse(void 0).success, e.isNullable = ()=>e.safeParse(null).success, e)), rI = x("_ZodString", (e, t)=>{
    ta.init(e, t), rP.init(e, t);
    let r = e._zod.bag;
    e.format = r.format ?? null, e.minLength = r.minimum ?? null, e.maxLength = r.maximum ?? null, e.regex = (...t)=>e.check(function(e, t) {
            return new e2({
                check: "string_format",
                format: "regex",
                ...H(t),
                pattern: e
            });
        }(...t)), e.includes = (...t)=>e.check(function(e, t) {
            return new e6({
                check: "string_format",
                format: "includes",
                ...H(t),
                includes: e
            });
        }(...t)), e.startsWith = (...t)=>e.check(function(e, t) {
            return new e5({
                check: "string_format",
                format: "starts_with",
                ...H(t),
                prefix: e
            });
        }(...t)), e.endsWith = (...t)=>e.check(function(e, t) {
            return new e8({
                check: "string_format",
                format: "ends_with",
                ...H(t),
                suffix: e
            });
        }(...t)), e.min = (...t)=>e.check(rf(...t)), e.max = (...t)=>e.check(rh(...t)), e.length = (...t)=>e.check(rp(...t)), e.nonempty = (...t)=>e.check(rf(1, ...t)), e.lowercase = (t)=>e.check(new e3({
            check: "string_format",
            format: "lowercase",
            ...H(t)
        })), e.uppercase = (t)=>e.check(new e4({
            check: "string_format",
            format: "uppercase",
            ...H(t)
        })), e.trim = ()=>e.check(rm((e)=>e.trim())), e.normalize = (...t)=>e.check(function(e) {
            return rm((t)=>t.normalize(e));
        }(...t)), e.toLowerCase = ()=>e.check(rm((e)=>e.toLowerCase())), e.toUpperCase = ()=>e.check(rm((e)=>e.toUpperCase()));
}), rE = x("ZodString", (e, t)=>{
    ta.init(e, t), rI.init(e, t), e.email = (t)=>e.check(new rj({
            type: "string",
            format: "email",
            check: "string_format",
            abort: !1,
            ...H(t)
        })), e.url = (t)=>e.check(new rA({
            type: "string",
            format: "url",
            check: "string_format",
            abort: !1,
            ...H(t)
        })), e.jwt = (t)=>e.check(new rG({
            type: "string",
            format: "jwt",
            check: "string_format",
            abort: !1,
            ...H(t)
        })), e.emoji = (t)=>e.check(new rD({
            type: "string",
            format: "emoji",
            check: "string_format",
            abort: !1,
            ...H(t)
        })), e.guid = (t)=>e.check(ra(r$, t)), e.uuid = (t)=>e.check(new rT({
            type: "string",
            format: "uuid",
            check: "string_format",
            abort: !1,
            ...H(t)
        })), e.uuidv4 = (t)=>e.check(new rT({
            type: "string",
            format: "uuid",
            check: "string_format",
            abort: !1,
            version: "v4",
            ...H(t)
        })), e.uuidv6 = (t)=>e.check(new rT({
            type: "string",
            format: "uuid",
            check: "string_format",
            abort: !1,
            version: "v6",
            ...H(t)
        })), e.uuidv7 = (t)=>e.check(new rT({
            type: "string",
            format: "uuid",
            check: "string_format",
            abort: !1,
            version: "v7",
            ...H(t)
        })), e.nanoid = (t)=>e.check(new rC({
            type: "string",
            format: "nanoid",
            check: "string_format",
            abort: !1,
            ...H(t)
        })), e.guid = (t)=>e.check(ra(r$, t)), e.cuid = (t)=>e.check(new rM({
            type: "string",
            format: "cuid",
            check: "string_format",
            abort: !1,
            ...H(t)
        })), e.cuid2 = (t)=>e.check(new rB({
            type: "string",
            format: "cuid2",
            check: "string_format",
            abort: !1,
            ...H(t)
        })), e.ulid = (t)=>e.check(new rF({
            type: "string",
            format: "ulid",
            check: "string_format",
            abort: !1,
            ...H(t)
        })), e.base64 = (t)=>e.check(new rH({
            type: "string",
            format: "base64",
            check: "string_format",
            abort: !1,
            ...H(t)
        })), e.base64url = (t)=>e.check(new rW({
            type: "string",
            format: "base64url",
            check: "string_format",
            abort: !1,
            ...H(t)
        })), e.xid = (t)=>e.check(new rL({
            type: "string",
            format: "xid",
            check: "string_format",
            abort: !1,
            ...H(t)
        })), e.ksuid = (t)=>e.check(new rZ({
            type: "string",
            format: "ksuid",
            check: "string_format",
            abort: !1,
            ...H(t)
        })), e.ipv4 = (t)=>e.check(new rR({
            type: "string",
            format: "ipv4",
            check: "string_format",
            abort: !1,
            ...H(t)
        })), e.ipv6 = (t)=>e.check(new rU({
            type: "string",
            format: "ipv6",
            check: "string_format",
            abort: !1,
            ...H(t)
        })), e.cidrv4 = (t)=>e.check(new rq({
            type: "string",
            format: "cidrv4",
            check: "string_format",
            abort: !1,
            ...H(t)
        })), e.cidrv6 = (t)=>e.check(new rV({
            type: "string",
            format: "cidrv6",
            check: "string_format",
            abort: !1,
            ...H(t)
        })), e.e164 = (t)=>e.check(new rK({
            type: "string",
            format: "e164",
            check: "string_format",
            abort: !1,
            ...H(t)
        })), e.datetime = (t)=>e.check(new rg({
            type: "string",
            format: "datetime",
            check: "string_format",
            offset: !1,
            local: !1,
            precision: null,
            ...H(t)
        })), e.date = (t)=>e.check(new rv({
            type: "string",
            format: "date",
            check: "string_format",
            ...H(t)
        })), e.time = (t)=>e.check(new ry({
            type: "string",
            format: "time",
            check: "string_format",
            precision: null,
            ...H(t)
        })), e.duration = (t)=>e.check(new rb({
            type: "string",
            format: "duration",
            check: "string_format",
            ...H(t)
        }));
});
function rz(e) {
    return new rE({
        type: "string",
        ...H(e)
    });
}
let rN = x("ZodStringFormat", (e, t)=>{
    ts.init(e, t), rI.init(e, t);
}), rj = x("ZodEmail", (e, t)=>{
    tc.init(e, t), rN.init(e, t);
}), r$ = x("ZodGUID", (e, t)=>{
    tl.init(e, t), rN.init(e, t);
}), rT = x("ZodUUID", (e, t)=>{
    tu.init(e, t), rN.init(e, t);
}), rA = x("ZodURL", (e, t)=>{
    td.init(e, t), rN.init(e, t);
}), rD = x("ZodEmoji", (e, t)=>{
    th.init(e, t), rN.init(e, t);
}), rC = x("ZodNanoID", (e, t)=>{
    tf.init(e, t), rN.init(e, t);
}), rM = x("ZodCUID", (e, t)=>{
    tp.init(e, t), rN.init(e, t);
}), rB = x("ZodCUID2", (e, t)=>{
    tm.init(e, t), rN.init(e, t);
}), rF = x("ZodULID", (e, t)=>{
    tg.init(e, t), rN.init(e, t);
}), rL = x("ZodXID", (e, t)=>{
    tv.init(e, t), rN.init(e, t);
}), rZ = x("ZodKSUID", (e, t)=>{
    ty.init(e, t), rN.init(e, t);
}), rR = x("ZodIPv4", (e, t)=>{
    tO.init(e, t), rN.init(e, t);
}), rU = x("ZodIPv6", (e, t)=>{
    tk.init(e, t), rN.init(e, t);
}), rq = x("ZodCIDRv4", (e, t)=>{
    tS.init(e, t), rN.init(e, t);
}), rV = x("ZodCIDRv6", (e, t)=>{
    tP.init(e, t), rN.init(e, t);
}), rH = x("ZodBase64", (e, t)=>{
    tE.init(e, t), rN.init(e, t);
}), rW = x("ZodBase64URL", (e, t)=>{
    tz.init(e, t), rN.init(e, t);
}), rK = x("ZodE164", (e, t)=>{
    tN.init(e, t), rN.init(e, t);
}), rG = x("ZodJWT", (e, t)=>{
    tj.init(e, t), rN.init(e, t);
}), rY = x("ZodNumber", (e, t)=>{
    t$.init(e, t), rP.init(e, t), e.gt = (t, r)=>e.check(ru(t, r)), e.gte = (t, r)=>e.check(rc(t, r)), e.min = (t, r)=>e.check(rc(t, r)), e.lt = (t, r)=>e.check(rs(t, r)), e.lte = (t, r)=>e.check(rl(t, r)), e.max = (t, r)=>e.check(rl(t, r)), e.int = (t)=>e.check(rQ(t)), e.safe = (t)=>e.check(rQ(t)), e.positive = (t)=>e.check(ru(0, t)), e.nonnegative = (t)=>e.check(rc(0, t)), e.negative = (t)=>e.check(rs(0, t)), e.nonpositive = (t)=>e.check(rl(0, t)), e.multipleOf = (t, r)=>e.check(rd(t, r)), e.step = (t, r)=>e.check(rd(t, r)), e.finite = ()=>e;
    let r = e._zod.bag;
    e.minValue = Math.max(r.minimum ?? -1 / 0, r.exclusiveMinimum ?? -1 / 0) ?? null, e.maxValue = Math.min(r.maximum ?? 1 / 0, r.exclusiveMaximum ?? 1 / 0) ?? null, e.isInt = (r.format ?? "").includes("int") || Number.isSafeInteger(r.multipleOf ?? 0.5), e.isFinite = !0, e.format = r.format ?? null;
});
function rJ(e) {
    return new rY({
        type: "number",
        checks: [],
        ...H(e)
    });
}
let rX = x("ZodNumberFormat", (e, t)=>{
    tT.init(e, t), rY.init(e, t);
});
function rQ(e) {
    return new rX({
        type: "number",
        check: "number_format",
        abort: !1,
        format: "safeint",
        ...H(e)
    });
}
let r0 = x("ZodBoolean", (e, t)=>{
    tA.init(e, t), rP.init(e, t);
});
function r1(e) {
    return new r0({
        type: "boolean",
        ...H(e)
    });
}
(e, t)=>{
    tD.init(e, t), rP.init(e, t), e.gte = (t, r)=>e.check(rc(t, r)), e.min = (t, r)=>e.check(rc(t, r)), e.gt = (t, r)=>e.check(ru(t, r)), e.gte = (t, r)=>e.check(rc(t, r)), e.min = (t, r)=>e.check(rc(t, r)), e.lt = (t, r)=>e.check(rs(t, r)), e.lte = (t, r)=>e.check(rl(t, r)), e.max = (t, r)=>e.check(rl(t, r)), e.positive = (t)=>e.check(ru(BigInt(0), t)), e.negative = (t)=>e.check(rs(BigInt(0), t)), e.nonpositive = (t)=>e.check(rl(BigInt(0), t)), e.nonnegative = (t)=>e.check(rc(BigInt(0), t)), e.multipleOf = (t, r)=>e.check(rd(t, r));
    let r = e._zod.bag;
    e.minValue = r.minimum ?? null, e.maxValue = r.maximum ?? null, e.format = r.format ?? null;
};
let r2 = x("ZodAny", (e, t)=>{
    tC.init(e, t), rP.init(e, t);
}), r3 = x("ZodUnknown", (e, t)=>{
    tM.init(e, t), rP.init(e, t);
});
function r4() {
    return new r3({
        type: "unknown"
    });
}
let r6 = x("ZodNever", (e, t)=>{
    tB.init(e, t), rP.init(e, t);
}), r5 = x("ZodArray", (e, t)=>{
    tL.init(e, t), rP.init(e, t), e.element = t.element, e.min = (t, r)=>e.check(rf(t, r)), e.nonempty = (t)=>e.check(rf(1, t)), e.max = (t, r)=>e.check(rh(t, r)), e.length = (t, r)=>e.check(rp(t, r)), e.unwrap = ()=>e.element;
});
function r8(e, t) {
    return new r5({
        type: "array",
        element: e,
        ...H(t)
    });
}
let r7 = x("ZodObject", (e, t)=>{
    tR.init(e, t), rP.init(e, t), $(e, "shape", ()=>t.shape), e.keyof = ()=>ns(Object.keys(e._zod.def.shape)), e.catchall = (t)=>e.clone({
            ...e._zod.def,
            catchall: t
        }), e.passthrough = ()=>e.clone({
            ...e._zod.def,
            catchall: r4()
        }), e.loose = ()=>e.clone({
            ...e._zod.def,
            catchall: r4()
        }), e.strict = ()=>e.clone({
            ...e._zod.def,
            catchall: new r6({
                type: "never",
                ...H(void 0)
            })
        }), e.strip = ()=>e.clone({
            ...e._zod.def,
            catchall: void 0
        }), e.extend = (t)=>(function(e, t) {
            if (!L(t)) throw Error("Invalid input to extend: expected a plain object");
            let r = D(e._zod.def, {
                get shape () {
                    let r = {
                        ...e._zod.def.shape,
                        ...t
                    };
                    return A(this, "shape", r), r;
                },
                checks: []
            });
            return V(e, r);
        })(e, t), e.merge = (t)=>{
        let r;
        return r = D(e._zod.def, {
            get shape () {
                let r = {
                    ...e._zod.def.shape,
                    ...t._zod.def.shape
                };
                return A(this, "shape", r), r;
            },
            get catchall () {
                return t._zod.def.catchall;
            },
            checks: []
        }), V(e, r);
    }, e.pick = (t)=>{
        let r, n;
        return r = e._zod.def, n = D(e._zod.def, {
            get shape () {
                let e = {};
                for(let n in t){
                    if (!(n in r.shape)) throw Error(`Unrecognized key: "${n}"`);
                    t[n] && (e[n] = r.shape[n]);
                }
                return A(this, "shape", e), e;
            },
            checks: []
        }), V(e, n);
    }, e.omit = (t)=>{
        let r, n;
        return r = e._zod.def, n = D(e._zod.def, {
            get shape () {
                let n = {
                    ...e._zod.def.shape
                };
                for(let e in t){
                    if (!(e in r.shape)) throw Error(`Unrecognized key: "${e}"`);
                    t[e] && delete n[e];
                }
                return A(this, "shape", n), n;
            },
            checks: []
        }), V(e, n);
    }, e.partial = (...t)=>{
        var r;
        let n;
        return r = t[0], n = D(e._zod.def, {
            get shape () {
                let t = e._zod.def.shape, n = {
                    ...t
                };
                if (r) for(let e in r){
                    if (!(e in t)) throw Error(`Unrecognized key: "${e}"`);
                    r[e] && (n[e] = nh ? new nh({
                        type: "optional",
                        innerType: t[e]
                    }) : t[e]);
                }
                else for(let e in t)n[e] = nh ? new nh({
                    type: "optional",
                    innerType: t[e]
                }) : t[e];
                return A(this, "shape", n), n;
            },
            checks: []
        }), V(e, n);
    }, e.required = (...t)=>{
        var r;
        let n;
        return r = t[0], n = D(e._zod.def, {
            get shape () {
                let t = e._zod.def.shape, n = {
                    ...t
                };
                if (r) for(let e in r){
                    if (!(e in n)) throw Error(`Unrecognized key: "${e}"`);
                    r[e] && (n[e] = new ny({
                        type: "nonoptional",
                        innerType: t[e]
                    }));
                }
                else for(let e in t)n[e] = new ny({
                    type: "nonoptional",
                    innerType: t[e]
                });
                return A(this, "shape", n), n;
            },
            checks: []
        }), V(e, n);
    };
});
function r9(e, t) {
    return new r7({
        type: "object",
        get shape () {
            return A(this, "shape", e ? T(e) : {}), this.shape;
        },
        ...H(t)
    });
}
function ne(e, t) {
    return new r7({
        type: "object",
        get shape () {
            return A(this, "shape", T(e)), this.shape;
        },
        catchall: r4(),
        ...H(t)
    });
}
let nt = x("ZodUnion", (e, t)=>{
    tq.init(e, t), rP.init(e, t), e.options = t.options;
});
function nr(e, t) {
    return new nt({
        type: "union",
        options: e,
        ...H(t)
    });
}
let nn = x("ZodIntersection", (e, t)=>{
    tV.init(e, t), rP.init(e, t);
}), ni = x("ZodRecord", (e, t)=>{
    tK.init(e, t), rP.init(e, t), e.keyType = t.keyType, e.valueType = t.valueType;
});
function no(e, t, r) {
    return new ni({
        type: "record",
        keyType: e,
        valueType: t,
        ...H(r)
    });
}
let na = x("ZodEnum", (e, t)=>{
    tJ.init(e, t), rP.init(e, t), e.enum = t.entries, e.options = Object.values(t.entries);
    let r = new Set(Object.keys(t.entries));
    e.extract = (e, n)=>{
        let i = {};
        for (let n of e)if (r.has(n)) i[n] = t.entries[n];
        else throw Error(`Key ${n} not found in enum`);
        return new na({
            ...t,
            checks: [],
            ...H(n),
            entries: i
        });
    }, e.exclude = (e, n)=>{
        let i = {
            ...t.entries
        };
        for (let t of e)if (r.has(t)) delete i[t];
        else throw Error(`Key ${t} not found in enum`);
        return new na({
            ...t,
            checks: [],
            ...H(n),
            entries: i
        });
    };
});
function ns(e, t) {
    return new na({
        type: "enum",
        entries: Array.isArray(e) ? Object.fromEntries(e.map((e)=>[
                e,
                e
            ])) : e,
        ...H(t)
    });
}
let nl = x("ZodLiteral", (e, t)=>{
    tX.init(e, t), rP.init(e, t), e.values = new Set(t.values), Object.defineProperty(e, "value", {
        get () {
            if (t.values.length > 1) throw Error("This schema contains multiple valid literal values. Use `.values` instead.");
            return t.values[0];
        }
    });
});
function nu(e, t) {
    return new nl({
        type: "literal",
        values: Array.isArray(e) ? e : [
            e
        ],
        ...H(t)
    });
}
let nc = x("ZodTransform", (e, t)=>{
    tQ.init(e, t), rP.init(e, t), e._zod.parse = (r, n)=>{
        r.addIssue = (n)=>{
            "string" == typeof n ? r.issues.push(er(n, r.value, t)) : (n.fatal && (n.continue = !1), n.code ?? (n.code = "custom"), n.input ?? (n.input = r.value), n.inst ?? (n.inst = e), r.issues.push(er(n)));
        };
        let i = t.transform(r.value, r);
        return i instanceof Promise ? i.then((e)=>(r.value = e, r)) : (r.value = i, r);
    };
});
function nd(e) {
    return new nc({
        type: "transform",
        transform: e
    });
}
let nh = x("ZodOptional", (e, t)=>{
    t1.init(e, t), rP.init(e, t), e.unwrap = ()=>e._zod.def.innerType;
});
function nf(e) {
    return new nh({
        type: "optional",
        innerType: e
    });
}
let np = x("ZodNullable", (e, t)=>{
    t2.init(e, t), rP.init(e, t), e.unwrap = ()=>e._zod.def.innerType;
});
function nm(e) {
    return new np({
        type: "nullable",
        innerType: e
    });
}
let ng = x("ZodDefault", (e, t)=>{
    t3.init(e, t), rP.init(e, t), e.unwrap = ()=>e._zod.def.innerType, e.removeDefault = e.unwrap;
}), nv = x("ZodPrefault", (e, t)=>{
    t6.init(e, t), rP.init(e, t), e.unwrap = ()=>e._zod.def.innerType;
}), ny = x("ZodNonOptional", (e, t)=>{
    t5.init(e, t), rP.init(e, t), e.unwrap = ()=>e._zod.def.innerType;
}), nb = x("ZodCatch", (e, t)=>{
    t7.init(e, t), rP.init(e, t), e.unwrap = ()=>e._zod.def.innerType, e.removeCatch = e.unwrap;
}), nw = x("ZodPipe", (e, t)=>{
    t9.init(e, t), rP.init(e, t), e.in = t.in, e.out = t.out;
});
function n_(e, t) {
    return new nw({
        type: "pipe",
        in: e,
        out: t
    });
}
let nx = x("ZodReadonly", (e, t)=>{
    rt.init(e, t), rP.init(e, t), e.unwrap = ()=>e._zod.def.innerType;
}), nO = x("ZodCustom", (e, t)=>{
    rn.init(e, t), rP.init(e, t);
}), nk = (...e)=>(function(e, t) {
        let r = H(t), n = r.truthy ?? [
            "true",
            "1",
            "yes",
            "on",
            "y",
            "enabled"
        ], i = r.falsy ?? [
            "false",
            "0",
            "no",
            "off",
            "n",
            "disabled"
        ];
        "sensitive" !== r.case && (n = n.map((e)=>"string" == typeof e ? e.toLowerCase() : e), i = i.map((e)=>"string" == typeof e ? e.toLowerCase() : e));
        let o = new Set(n), a = new Set(i), s = e.Pipe ?? t9, l = e.Boolean ?? tA, u = e.String ?? ta, c = new (e.Transform ?? tQ)({
            type: "transform",
            transform: (e, t)=>{
                let n = e;
                return "sensitive" !== r.case && (n = n.toLowerCase()), !!o.has(n) || !a.has(n) && (t.issues.push({
                    code: "invalid_value",
                    expected: "stringbool",
                    values: [
                        ...o,
                        ...a
                    ],
                    input: t.value,
                    inst: c,
                    continue: !1
                }), {});
            },
            error: r.error
        }), d = new s({
            type: "pipe",
            in: new u({
                type: "string",
                error: r.error
            }),
            out: c,
            error: r.error
        });
        return new s({
            type: "pipe",
            in: d,
            out: new l({
                type: "boolean",
                error: r.error
            }),
            error: r.error
        });
    })({
        Pipe: nw,
        Boolean: r0,
        String: rE,
        Transform: nc
    }, ...e);
function nS(e, t, r, n, i, o, a) {
    try {
        var s = e[o](a), l = s.value;
    } catch (e) {
        r(e);
        return;
    }
    s.done ? t(l) : Promise.resolve(l).then(n, i);
}
function nP(e) {
    return function() {
        var t = this, r = arguments;
        return new Promise(function(n, i) {
            var o = e.apply(t, r);
            function a(e) {
                nS(o, n, i, a, s, "next", e);
            }
            function s(e) {
                nS(o, n, i, a, s, "throw", e);
            }
            a(void 0);
        });
    };
}
let nI = r9({
    value: rz(),
    expiresAt: rJ()
}), nE = new class {
    get(e) {
        return nP(function*() {
            let t = yield Widget.storage.get(e);
            if (!t) return null;
            let r = function(e, t) {
                let r = ef(e);
                if (!r) return null;
                let { success: n, data: i, error: o } = t.safeParse(r);
                return n ? i : (console.warn(`Failed to parse JSON with Zod: ${e}`, o), null);
            }(t, nI);
            return r ? (null == r ? void 0 : r.expiresAt) < Date.now() ? (console.warn(`Storage value for key: ${e} has expired`), this.remove(e), null) : r.value : (console.warn(`Failed to parse storage value for key: ${e}`), this.remove(e), null);
        }).call(this);
    }
    set(e, t, r) {
        var n;
        let i = null != (n = null == r ? void 0 : r.ttl) ? n : this.defaultTTL, o = Date.now() + i, a = nI.parse({
            value: t,
            expiresAt: o
        });
        return Widget.storage.set(e, JSON.stringify(a));
    }
    remove(e) {
        return Widget.storage.remove(e);
    }
    clear() {
        return Widget.storage.clear();
    }
    getJson(e) {
        return nP(function*() {
            let t = yield this.get(e);
            return t ? ef(t) : null;
        }).call(this);
    }
    setJson(e, t, r) {
        return this.set(e, JSON.stringify(t), r);
    }
    constructor(){
        var e;
        (e = "defaultTTL") in this ? Object.defineProperty(this, e, {
            value: 300000,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : this[e] = 300000;
    }
}();
l = {
    get: Widget.http.get.bind(Widget.http),
    post: Widget.http.post.bind(Widget.http)
}, eh.initializeAdapter(l), eh.initializeStorageAdapter(nE);
var nz = v(337), nN = v.n(nz);
class nj {
    debug(e, ...t) {
        console.debug(`[${this.name}] ${e}`, ...t);
    }
    info(e, ...t) {
        console.info(`[${this.name}] ${e}`, ...t);
    }
    warn(e, ...t) {
        console.warn(`[${this.name}] ${e}`, ...t);
    }
    error(e, ...t) {
        console.error(`[${this.name}] ${e}`, ...t);
    }
    constructor(e){
        var t, r;
        r = void 0, (t = "name") in this ? Object.defineProperty(this, t, {
            value: r,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : this[t] = r, this.name = e;
    }
}
function n$(e, t, r, n, i, o, a) {
    try {
        var s = e[o](a), l = s.value;
    } catch (e) {
        r(e);
        return;
    }
    s.done ? t(l) : Promise.resolve(l).then(n, i);
}
function nT(e) {
    return function() {
        var t = this, r = arguments;
        return new Promise(function(n, i) {
            var o = e.apply(t, r);
            function a(e) {
                n$(o, n, i, a, s, "next", e);
            }
            function s(e) {
                n$(o, n, i, a, s, "throw", e);
            }
            a(void 0);
        });
    };
}
function nA(e, t, r) {
    return t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e;
}
class nD {
    getCK() {
        return nT(function*() {
            let e = "doubanHistory:ck", t = yield nE.get(e);
            return t || (yield this.fetch.get("https://m.douban.com/"), t = this.fetch.getCookie("ck"), yield nE.set(e, t)), ccDiag("ck=" + (null == t ? 0 : String(t).length)), this.fetch.setCookie({
                ck: t
            }), t;
        }).call(this);
    }
    setStatus(e, t, r) {
        return nT(function*() {
            let n = yield this.getCK(), ccCfg = null != this.config.customComment ? String(this.config.customComment).trim() : "", ccKeep = "";
            try {
                let ccCur = yield this.fetch.get(`https://m.douban.com/rexxar/api/v2/${e}/${t}/interest?ck=${n}`);
                ccKeep = ccCur && ccCur.data && ccCur.data.comment ? String(ccCur.data.comment) : "";
            } catch (ccErr) {
                ccDiag("读短评失败");
            }
            let ccBody = {
                ck: n,
                tags: "",
                sync_douban: 1,
                rating: 0
            }, ccText = ccCfg || ccKeep;
            ccText && (ccBody.comment = ccText), ccDiag("comment=" + (ccCfg ? "配置" : ccKeep ? "保留已有" : "无"));
            let i = yield this.fetch.post(`https://m.douban.com/rexxar/api/v2/${e}/${t}/${r}`, nz.qs.stringify(ccBody), {
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                    Referer: `https://m.douban.com/movie/subject/${t}/`
                }
            });
            ccDiag("post=" + (i && (i.statusCode || i.status) ? i.statusCode || i.status : "?") + "/" + r), this.logger.info(`设置 ${e} ${t} 状态为 ${r}`, i.data);
        }).call(this);
    }
    constructor(e){
        nA(this, "config", void 0), nA(this, "fetch", void 0), nA(this, "logger", void 0), this.config = e, this.fetch = new eh(), this.logger = new nj("DoubanHistory"), this.fetch.setCookie({
            dbcl2: e.dbcl2
        });
    }
}
let nC = [
    "tencent",
    "youku",
    "iqiyi",
    "bilibili",
    "mgtv",
    "renren"
], nM = new Set(nC);
function nB() {
    let e, t;
    return {
        localeError: (e = {
            string: {
                unit: "字符",
                verb: "包含"
            },
            file: {
                unit: "字节",
                verb: "包含"
            },
            array: {
                unit: "项",
                verb: "包含"
            },
            set: {
                unit: "项",
                verb: "包含"
            }
        }, t = {
            regex: "输入",
            email: "电子邮件",
            url: "URL",
            emoji: "表情符号",
            uuid: "UUID",
            uuidv4: "UUIDv4",
            uuidv6: "UUIDv6",
            nanoid: "nanoid",
            guid: "GUID",
            cuid: "cuid",
            cuid2: "cuid2",
            ulid: "ULID",
            xid: "XID",
            ksuid: "KSUID",
            datetime: "ISO日期时间",
            date: "ISO日期",
            time: "ISO时间",
            duration: "ISO时长",
            ipv4: "IPv4地址",
            ipv6: "IPv6地址",
            cidrv4: "IPv4网段",
            cidrv6: "IPv6网段",
            base64: "base64编码字符串",
            base64url: "base64url编码字符串",
            json_string: "JSON字符串",
            e164: "E.164号码",
            jwt: "JWT",
            template_literal: "输入"
        }, (r)=>{
            switch(r.code){
                case "invalid_type":
                    return `无效输入：期望 ${r.expected}，实际接收 ${((e)=>{
                        let t = typeof e;
                        switch(t){
                            case "number":
                                return Number.isNaN(e) ? "非数字(NaN)" : "数字";
                            case "object":
                                if (Array.isArray(e)) return "数组";
                                if (null === e) return "空值(null)";
                                if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor) return e.constructor.name;
                        }
                        return t;
                    })(r.input)}`;
                case "invalid_value":
                    if (1 === r.values.length) return `无效输入：期望 ${W(r.values[0])}`;
                    return `无效选项：期望以下之一 ${P(r.values, "|")}`;
                case "too_big":
                    {
                        let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
                        if (n) return `数值过大：期望 ${r.origin ?? "值"} ${t}${r.maximum.toString()} ${n.unit ?? "个元素"}`;
                        return `数值过大：期望 ${r.origin ?? "值"} ${t}${r.maximum.toString()}`;
                    }
                case "too_small":
                    {
                        let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
                        if (n) return `数值过小：期望 ${r.origin} ${t}${r.minimum.toString()} ${n.unit}`;
                        return `数值过小：期望 ${r.origin} ${t}${r.minimum.toString()}`;
                    }
                case "invalid_format":
                    if ("starts_with" === r.format) return `无效字符串：必须以 "${r.prefix}" 开头`;
                    if ("ends_with" === r.format) return `无效字符串：必须以 "${r.suffix}" 结尾`;
                    if ("includes" === r.format) return `无效字符串：必须包含 "${r.includes}"`;
                    if ("regex" === r.format) return `无效字符串：必须满足正则表达式 ${r.pattern}`;
                    return `无效${t[r.format] ?? r.format}`;
                case "not_multiple_of":
                    return `无效数字：必须是 ${r.divisor} 的倍数`;
                case "unrecognized_keys":
                    return `出现未知的键(key): ${P(r.keys, ", ")}`;
                case "invalid_key":
                    return `${r.origin} 中的键(key)无效`;
                case "invalid_union":
                    return "无效输入";
                case "invalid_element":
                    return `${r.origin} 中包含无效值(value)`;
                default:
                    return `无效输入`;
            }
        })
    };
}
function nF(e) {
    return new rE({
        type: "string",
        coerce: !0,
        ...H(e)
    });
}
function nL(e) {
    return new rY({
        type: "number",
        coerce: !0,
        checks: [],
        ...H(e)
    });
}
p || (p = {}), S({
    localeError: (a = {
        string: {
            unit: "characters",
            verb: "to have"
        },
        file: {
            unit: "bytes",
            verb: "to have"
        },
        array: {
            unit: "items",
            verb: "to have"
        },
        set: {
            unit: "items",
            verb: "to have"
        }
    }, s = {
        regex: "input",
        email: "email address",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO datetime",
        date: "ISO date",
        time: "ISO time",
        duration: "ISO duration",
        ipv4: "IPv4 address",
        ipv6: "IPv6 address",
        cidrv4: "IPv4 range",
        cidrv6: "IPv6 range",
        base64: "base64-encoded string",
        base64url: "base64url-encoded string",
        json_string: "JSON string",
        e164: "E.164 number",
        jwt: "JWT",
        template_literal: "input"
    }, (e)=>{
        switch(e.code){
            case "invalid_type":
                return `Invalid input: expected ${e.expected}, received ${((e)=>{
                    let t = typeof e;
                    switch(t){
                        case "number":
                            return Number.isNaN(e) ? "NaN" : "number";
                        case "object":
                            if (Array.isArray(e)) return "array";
                            if (null === e) return "null";
                            if (Object.getPrototypeOf(e) !== Object.prototype && e.constructor) return e.constructor.name;
                    }
                    return t;
                })(e.input)}`;
            case "invalid_value":
                if (1 === e.values.length) return `Invalid input: expected ${W(e.values[0])}`;
                return `Invalid option: expected one of ${P(e.values, "|")}`;
            case "too_big":
                {
                    let t = e.inclusive ? "<=" : "<", r = a[e.origin] ?? null;
                    if (r) return `Too big: expected ${e.origin ?? "value"} to have ${t}${e.maximum.toString()} ${r.unit ?? "elements"}`;
                    return `Too big: expected ${e.origin ?? "value"} to be ${t}${e.maximum.toString()}`;
                }
            case "too_small":
                {
                    let t = e.inclusive ? ">=" : ">", r = a[e.origin] ?? null;
                    if (r) return `Too small: expected ${e.origin} to have ${t}${e.minimum.toString()} ${r.unit}`;
                    return `Too small: expected ${e.origin} to be ${t}${e.minimum.toString()}`;
                }
            case "invalid_format":
                if ("starts_with" === e.format) return `Invalid string: must start with "${e.prefix}"`;
                if ("ends_with" === e.format) return `Invalid string: must end with "${e.suffix}"`;
                if ("includes" === e.format) return `Invalid string: must include "${e.includes}"`;
                if ("regex" === e.format) return `Invalid string: must match pattern ${e.pattern}`;
                return `Invalid ${s[e.format] ?? e.format}`;
            case "not_multiple_of":
                return `Invalid number: must be a multiple of ${e.divisor}`;
            case "unrecognized_keys":
                return `Unrecognized key${e.keys.length > 1 ? "s" : ""}: ${P(e.keys, ", ")}`;
            case "invalid_key":
                return `Invalid key in ${e.origin}`;
            case "invalid_union":
            default:
                return "Invalid input";
            case "invalid_element":
                return `Invalid value in ${e.origin}`;
        }
    })
}), S(nB()), parseInt("ffffff", 16);
let nZ = {
    tencent: "腾讯视频",
    iqiyi: "爱奇艺",
    youku: "优酷视频",
    bilibili: "哔哩哔哩",
    renren: "人人视频",
    mgtv: "芒果 TV"
}, nR = r9({
    tmdbId: nF().optional(),
    type: ns([
        "movie",
        "tv"
    ]).transform((e)=>e).catch("movie"),
    title: nF().optional(),
    seriesName: nF().optional(),
    episodeName: nF().optional(),
    season: nL().optional(),
    airDate: nF().optional(),
    episode: nL().optional(),
    fuzzyMatch: ns([
        "always",
        "never",
        "auto"
    ]).catch("auto").optional().default("auto"),
    qihooSearch: nk().catch(!1).optional().default(!1)
}), nU = "__empty__";
S(nB());
var nq = ((u = {}).Movie = "movie", u.TV = "tv", u);
let nV = "ffffff", nH = parseInt(nV, 16), nW = r9({
    tmdbId: nF().optional(),
    type: ns([
        "movie",
        "tv"
    ]).transform((e)=>e).catch("movie"),
    title: nF().optional(),
    seriesName: nF().optional(),
    episodeName: nF().optional(),
    season: nL().optional(),
    airDate: nF().optional(),
    episode: nL().optional(),
    fuzzyMatch: ns([
        "always",
        "never",
        "auto"
    ]).catch("auto").optional().default("auto"),
    qihooSearch: nk().catch(!1).optional().default(!1)
});
class nK {
    debug(e, ...t) {
        console.debug(`[${this.name}] ${e}`, ...t);
    }
    info(e, ...t) {
        console.info(`[${this.name}] ${e}`, ...t);
    }
    warn(e, ...t) {
        console.warn(`[${this.name}] ${e}`, ...t);
    }
    error(e, ...t) {
        console.error(`[${this.name}] ${e}`, ...t);
    }
    constructor(e){
        var t, r;
        r = void 0, (t = "name") in this ? Object.defineProperty(this, t, {
            value: r,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : this[t] = r, this.name = e;
    }
}
var nG = v(716);
function nY(e, t) {
    let r = function(e) {
        try {
            if (!e) return null;
            return JSON.parse(e);
        } catch (e) {
            return null;
        }
    }(e);
    if (!r) return null;
    let { success: n, data: i, error: o } = t.safeParse(r);
    return n ? i : (console.warn(`Failed to parse JSON with Zod: ${e}`, o), null);
}
let nJ = "^(.*?)((.+?版)|(特(别|典))|((导|演)员|嘉宾|角色)访谈|福利|先导|彩蛋|花絮|预告|特辑|专访|访谈|幕后|周边|资讯|看点|速看|回顾|盘点|合集|PV|MV|CM|OST|ED|OP|BD|特典|SP|NCOP|NCED|MENU|Web-DL|rip|x264|x265|aac|flac)(.*?)$", nX = (e)=>{
    let t = [
        nJ
    ];
    (null == e ? void 0 : e.trim()) && t.push(e);
    let r = t.join("|");
    try {
        return RegExp(r, "i");
    } catch (e) {
        return console.error("编译分集黑名单正则表达式失败：", r, "错误：", e), RegExp(nJ, "i");
    }
}, nQ = (e)=>{
    let t;
    if (!e) return null;
    let r = (t = (t = e.trim()).replace(/[０-９]/g, (e)=>String.fromCharCode(e.charCodeAt(0) - 0xff10 + 0x30))).replace(/\u3000/g, " ");
    {
        let e = /^第\s*([0-9]+)\s*[集话話回期](?=$|[\s:：（(])/.exec(r);
        if (e) return n0(e[1]);
    }
    {
        let e = /第\s*([0-9]+)\s*(?:[集话話回期])\s*$/.exec(r);
        if (e) return n0(e[1]);
    }
    {
        let e = /第\s*([零〇一二两三四五六七八九十百千万萬]+)\s*(?:[集话話回期])\s*$/.exec(r);
        if (e) {
            let t = function(e) {
                let t = {
                    零: 0,
                    〇: 0,
                    一: 1,
                    二: 2,
                    两: 2,
                    三: 3,
                    四: 4,
                    五: 5,
                    六: 6,
                    七: 7,
                    八: 8,
                    九: 9
                }, r = {
                    十: 10,
                    百: 100,
                    千: 1000,
                    万: 10000,
                    萬: 10000
                }, n = 0, i = 0, o = 0;
                for (let a of e)if (a in t) o = t[a];
                else if (a in r) {
                    let e = r[a];
                    10000 === e ? (n += i = (i + (o || 0)) * e, i = 0) : i += (o || 1) * e, o = 0;
                }
                return n + i + o;
            }(e[1]);
            return Number.isFinite(t) ? t : null;
        }
    }
    {
        let e = /S\d{1,3}\s*E(\d{1,4})\s*$/i.exec(r);
        if (e) return n0(e[1]);
    }
    {
        let e = /EP?\s*0*(\d{1,4})\s*$/i.exec(r);
        if (e) return n0(e[1]);
    }
    {
        let e = /(?:^|[\s_\-（(【[])\s*0*(\d{1,5})\s*(?:[】\])）])?\s*(?:END|FIN|完|完结)?\s*$/i.exec(r);
        if (e) return n0(e[1]);
    }
    return null;
};
function n0(e) {
    let t = parseInt(e, 10);
    return Number.isFinite(t) ? t : null;
}
function n1(e, t, r, n, i, o, a) {
    try {
        var s = e[o](a), l = s.value;
    } catch (e) {
        r(e);
        return;
    }
    s.done ? t(l) : Promise.resolve(l).then(n, i);
}
function n2(e, t, r) {
    return t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e;
}
var n3 = ((c = {})[c.SCROLL = 1] = "SCROLL", c[c.BOTTOM = 4] = "BOTTOM", c[c.TOP = 5] = "TOP", c);
let n4 = r9({
    id: nF().optional(),
    timestamp: nL(),
    mode: ns(n3).catch(1).optional().default(1),
    color: rJ().catch(nH).optional().default(nH),
    content: rz(),
    likeCount: r4().optional()
});
class n6 {
    get providerConfig() {
        return this._providerConfig;
    }
    set providerConfig(e) {
        let t = e[this.providerName];
        t && (this.logger.debug("设置 Provider 配置", t), this._providerConfig = e);
    }
    parseProviderIdString(e) {
        let t = (0, _.parse)(e), r = this.idSchema.safeParse(t);
        if (!r.success) throw Error(`${this.providerName}: ${ea(r.error)}`);
        return r.data;
    }
    generateIdString(e) {
        let t = this.idSchema.safeParse(e);
        if (!t.success) throw Error(`${this.providerName}: ${ea(t.error)}`);
        return (0, _.stringify)(t.data);
    }
    parseProviderUrl(e) {
        var t;
        return (t = function*() {
            return null;
        }, function() {
            var e = this, r = arguments;
            return new Promise(function(n, i) {
                var o = t.apply(e, r);
                function a(e) {
                    n1(o, n, i, a, s, "next", e);
                }
                function s(e) {
                    n1(o, n, i, a, s, "throw", e);
                }
                a(void 0);
            });
        })();
    }
    parseIdString(e) {
        try {
            return this.parseProviderIdString(e);
        } catch (t) {
            return this.logger.error("parseIdString", e, t), null;
        }
    }
    getEpisodeIndexFromTitle(e) {
        return nQ(e);
    }
    get episodeBlacklistPattern() {
        return nX(this.PROVIDER_SPECIFIC_BLACKLIST);
    }
    constructor(e = {
        fetch: new eh()
    }){
        var t;
        n2(this, "providerName", "base"), n2(this, "logger", void 0), n2(this, "fetch", void 0), n2(this, "_providerConfig", {}), n2(this, "PROVIDER_SPECIFIC_BLACKLIST", ""), this.fetch = e.fetch, this.logger = null != (t = e.logger) ? t : new nK(this.providerName);
    }
}
let n5 = {
    上: "upper",
    中: "middle",
    下: "lower"
}, n8 = /先导|预告|抢先|超前|试看|预热|发布会/i, n7 = /加更|番外|花絮|纯享|未播|彩蛋|删减|精彩(?:片段|看点|回顾|集锦)|看点|NG|PD\s*VLOG|VLOG|精编|会员(?:专享|专属|加长|版)|衍生|售后|幕后|饭局|跑图|猫咖|有猫腻|茶话会|专访|访谈|采访|片尾曲|插曲|主题曲|背景音乐|OST|MV|前季回顾|剧情回顾|往期回顾|内容总结|剧情盘点|合集|混剪|REACTION|短片|合唱|解锁中|开推吧[！!]?X/i, n9 = /特别(?:篇|版|企划)|特辑|SP(?:\b|$)/i, ie = (e)=>e.trim().replace(/[０-９]/g, (e)=>String.fromCharCode(e.charCodeAt(0) - 0xff10 + 0x30)).replace(/\u3000/g, " "), it = (e)=>{
    if (/^\d+$/.test(e)) {
        let t = Number.parseInt(e, 10);
        return Number.isFinite(t) ? t : null;
    }
    return nQ(`第${e}期`);
}, ir = (e)=>{
    var t;
    let r = null != (t = e.split(/[：:]/, 1)[0]) ? t : e;
    return n8.test(r) ? "preview" : n7.test(r) ? "bonus" : n9.test(r) ? "special" : "main";
}, ii = (e)=>{
    if (!e) return;
    let t = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/.exec(e.trim());
    if (t) return [
        t[1],
        t[2].padStart(2, "0"),
        t[3].padStart(2, "0")
    ].join("-");
}, io = (e)=>{
    let t = ie(e);
    if (!t) return {
        episodeNumber: null,
        part: "whole",
        edition: ir(t)
    };
    let r = /第\s*([0-9]+|[零〇一二两三四五六七八九十百千万萬]+)\s*期(?:\s*[（(【[]?\s*([上中下])\s*[）)】\]]?)?/.exec(t);
    return {
        episodeNumber: (null == r ? void 0 : r[1]) ? it(r[1]) : null,
        part: ((e, t)=>{
            var r;
            let n = null == t ? void 0 : t[2];
            if (n && n5[n]) return n5[n];
            let i = null == (r = /^(?:正片\s*)?[（(【[]?\s*([上中下])\s*[）)】\]]?\s*[:：]/.exec(e)) ? void 0 : r[1];
            return i && n5[i] ? n5[i] : "whole";
        })(t, r),
        edition: ir(t)
    };
}, ia = {
    main: 0,
    bonus: 1,
    special: 2,
    preview: 3
}, is = {
    whole: 0,
    upper: 1,
    middle: 2,
    lower: 3
}, il = (e, t)=>{
    var r, n;
    return void 0 === t || e.episodeNumber === t ? e : (r = function(e) {
        for(var t = 1; t < arguments.length; t++){
            var r = null != arguments[t] ? arguments[t] : {}, n = Object.keys(r);
            "function" == typeof Object.getOwnPropertySymbols && (n = n.concat(Object.getOwnPropertySymbols(r).filter(function(e) {
                return Object.getOwnPropertyDescriptor(r, e).enumerable;
            }))), n.forEach(function(t) {
                var n;
                n = r[t], t in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n;
            });
        }
        return e;
    }({}, e), n = n = {
        episodeNumber: t
    }, Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(n)) : (function(e, t) {
        var r = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var n = Object.getOwnPropertySymbols(e);
            r.push.apply(r, n);
        }
        return r;
    })(Object(n)).forEach(function(e) {
        Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(n, e));
    }), r);
}, iu = (e, t, r = {})=>{
    var n;
    let i = io(null != (n = r.episodeName) ? n : ""), o = ii(r.airDate), a = null !== i.episodeNumber, s = !1, l = e.filter((e)=>"preview" !== e.episodeEdition);
    if (a) l = l.filter((e)=>e.episodeNumber === i.episodeNumber);
    else if (void 0 !== t) {
        let e = l.filter((e)=>e.episodeNumber === t);
        if (e.length) l = e, s = !0;
        else if (!o) return [];
    }
    if (!l.length) return [];
    if ("main" !== i.edition) {
        let e = l.filter((e)=>e.episodeEdition === i.edition);
        if (!e.length) return [];
        l = e;
    } else {
        let e = l.filter((e)=>{
            var t;
            return (null != (t = e.episodeEdition) ? t : "main") === "main";
        });
        e.length && (l = e);
    }
    if ("whole" !== i.part) {
        let e = l.filter((e)=>e.episodePart === i.part);
        if (!e.length) return [];
        l = e;
    } else {
        let e = l.filter((e)=>{
            var t;
            return (null != (t = e.episodePart) ? t : "whole") === "whole";
        });
        e.length && (l = e);
    }
    if (o && !a) {
        let e = l.filter((e)=>ii(e.airDate) === o);
        if (e.length) l = e;
        else if (!s) return [];
    }
    return [
        ...l
    ].sort((e, t)=>{
        var r, n, i, o, a, s;
        let l = e.episodeNumber - t.episodeNumber;
        if (0 !== l) return l;
        let u = ia[null != (r = e.episodeEdition) ? r : "main"] - ia[null != (n = t.episodeEdition) ? n : "main"];
        if (0 !== u) return u;
        let c = is[null != (i = e.episodePart) ? i : "whole"] - is[null != (o = t.episodePart) ? o : "whole"];
        return 0 !== c ? c : (null != (a = e.airDate) ? a : "").localeCompare(null != (s = t.airDate) ? s : "");
    }).map((e)=>il(e, t));
}, ic = (e, t = {})=>{
    var r;
    let n = null == (r = t.episodeName) ? void 0 : r.trim();
    return (!n || null !== io(n).episodeNumber) && !(new Set(e.flatMap((e)=>{
        let t = /^(?:正片\s*)?第\s*([0-9]+|[零〇一二两三四五六七八九十百千万萬]+)\s*(?:集|话|話|回)/.exec(ie(e)), r = (null == t ? void 0 : t[1]) ? it(t[1]) : null;
        return null === r ? [] : [
            r
        ];
    })).size >= 2) && new Set(e.flatMap((e)=>{
        let t = io(e);
        return null !== t.episodeNumber && "main" === t.edition ? [
            t.episodeNumber
        ] : [];
    })).size >= 2;
};
var id = v(596);
let ih = id.Reader, ip = id.Writer, im = id.util, ig = id.roots.default || (id.roots.default = {}), iv = (t = {}, r = {}, n = {}, i = {}, (o = {}).DanmakuElem = function() {
    function e(e) {
        if (e) for(let t = Object.keys(e), r = 0; r < t.length; ++r)null != e[t[r]] && "__proto__" !== t[r] && (this[t[r]] = e[t[r]]);
    }
    return e.prototype.id = im.Long ? im.Long.fromBits(0, 0, !1) : 0, e.prototype.progress = 0, e.prototype.mode = 0, e.prototype.fontsize = 0, e.prototype.color = 0, e.prototype.midHash = "", e.prototype.content = "", e.prototype.ctime = im.Long ? im.Long.fromBits(0, 0, !1) : 0, e.prototype.weight = 0, e.prototype.action = "", e.prototype.pool = 0, e.prototype.idStr = "", e.prototype.attr = 0, e.prototype.animation = "", e.prototype.likeNum = 0, e.prototype.colorV2 = "", e.prototype.dmTypeV2 = 0, e.create = function(t) {
        return new e(t);
    }, e.encode = function(e, t, r) {
        if (t || (t = ip.create()), void 0 === r && (r = 0), r > im.recursionLimit) throw Error("max depth exceeded");
        if (null != e.id && Object.hasOwnProperty.call(e, "id") && t.uint32(8).int64(e.id), null != e.progress && Object.hasOwnProperty.call(e, "progress") && t.uint32(16).int32(e.progress), null != e.mode && Object.hasOwnProperty.call(e, "mode") && t.uint32(24).int32(e.mode), null != e.fontsize && Object.hasOwnProperty.call(e, "fontsize") && t.uint32(32).int32(e.fontsize), null != e.color && Object.hasOwnProperty.call(e, "color") && t.uint32(40).uint32(e.color), null != e.midHash && Object.hasOwnProperty.call(e, "midHash") && t.uint32(50).string(e.midHash), null != e.content && Object.hasOwnProperty.call(e, "content") && t.uint32(58).string(e.content), null != e.ctime && Object.hasOwnProperty.call(e, "ctime") && t.uint32(64).int64(e.ctime), null != e.weight && Object.hasOwnProperty.call(e, "weight") && t.uint32(72).int32(e.weight), null != e.action && Object.hasOwnProperty.call(e, "action") && t.uint32(82).string(e.action), null != e.pool && Object.hasOwnProperty.call(e, "pool") && t.uint32(88).int32(e.pool), null != e.idStr && Object.hasOwnProperty.call(e, "idStr") && t.uint32(98).string(e.idStr), null != e.attr && Object.hasOwnProperty.call(e, "attr") && t.uint32(104).int32(e.attr), null != e.animation && Object.hasOwnProperty.call(e, "animation") && t.uint32(114).string(e.animation), null != e.likeNum && Object.hasOwnProperty.call(e, "likeNum") && t.uint32(120).uint32(e.likeNum), null != e.colorV2 && Object.hasOwnProperty.call(e, "colorV2") && t.uint32(130).string(e.colorV2), null != e.dmTypeV2 && Object.hasOwnProperty.call(e, "dmTypeV2") && t.uint32(136).uint32(e.dmTypeV2), null != e.$unknowns && Object.hasOwnProperty.call(e, "$unknowns")) for(let r = 0; r < e.$unknowns.length; ++r)t.raw(e.$unknowns[r]);
        return t;
    }, e.encodeDelimited = function(e, t) {
        return this.encode(e, t && t.len ? t.fork() : t).ldelim();
    }, e.decode = function(e, t, r, n, i) {
        if (e instanceof ih || (e = ih.create(e)), void 0 === n && (n = 0), n > ih.recursionLimit) throw Error("max depth exceeded");
        let o = void 0 === t ? e.len : e.pos + t, a = i || new ig.biliproto.community.service.dm.v1.DanmakuElem(), s;
        for(; e.pos < o;){
            let t = e.pos, i = e.tag();
            if (i === r) {
                r = void 0;
                break;
            }
            let o = 7 & i;
            switch(i >>>= 3){
                case 1:
                    if (0 !== o) break;
                    ("object" == typeof (s = e.int64()) ? s.low || s.high : 0 !== s) ? a.id = s : delete a.id;
                    continue;
                case 2:
                    if (0 !== o) break;
                    (s = e.int32()) ? a.progress = s : delete a.progress;
                    continue;
                case 3:
                    if (0 !== o) break;
                    (s = e.int32()) ? a.mode = s : delete a.mode;
                    continue;
                case 4:
                    if (0 !== o) break;
                    (s = e.int32()) ? a.fontsize = s : delete a.fontsize;
                    continue;
                case 5:
                    if (0 !== o) break;
                    (s = e.uint32()) ? a.color = s : delete a.color;
                    continue;
                case 6:
                    if (2 !== o) break;
                    (s = e.string()).length ? a.midHash = s : delete a.midHash;
                    continue;
                case 7:
                    if (2 !== o) break;
                    (s = e.string()).length ? a.content = s : delete a.content;
                    continue;
                case 8:
                    if (0 !== o) break;
                    ("object" == typeof (s = e.int64()) ? s.low || s.high : 0 !== s) ? a.ctime = s : delete a.ctime;
                    continue;
                case 9:
                    if (0 !== o) break;
                    (s = e.int32()) ? a.weight = s : delete a.weight;
                    continue;
                case 10:
                    if (2 !== o) break;
                    (s = e.string()).length ? a.action = s : delete a.action;
                    continue;
                case 11:
                    if (0 !== o) break;
                    (s = e.int32()) ? a.pool = s : delete a.pool;
                    continue;
                case 12:
                    if (2 !== o) break;
                    (s = e.string()).length ? a.idStr = s : delete a.idStr;
                    continue;
                case 13:
                    if (0 !== o) break;
                    (s = e.int32()) ? a.attr = s : delete a.attr;
                    continue;
                case 14:
                    if (2 !== o) break;
                    (s = e.string()).length ? a.animation = s : delete a.animation;
                    continue;
                case 15:
                    if (0 !== o) break;
                    (s = e.uint32()) ? a.likeNum = s : delete a.likeNum;
                    continue;
                case 16:
                    if (2 !== o) break;
                    (s = e.string()).length ? a.colorV2 = s : delete a.colorV2;
                    continue;
                case 17:
                    if (0 !== o) break;
                    (s = e.uint32()) ? a.dmTypeV2 = s : delete a.dmTypeV2;
                    continue;
            }
            e.skipType(o, n, i), im.makeProp(a, "$unknowns", !1), (a.$unknowns || (a.$unknowns = [])).push(e.raw(t, e.pos));
        }
        if (void 0 !== r) throw Error("missing end group");
        return a;
    }, e.decodeDelimited = function(e) {
        return e instanceof ih || (e = new ih(e)), this.decode(e, e.uint32());
    }, e.verify = function(e, t) {
        return "object" != typeof e || null === e ? "object expected" : (void 0 === t && (t = 0), t > im.recursionLimit) ? "max depth exceeded" : null != e.id && e.hasOwnProperty("id") && !im.isInteger(e.id) && !(e.id && im.isInteger(e.id.low) && im.isInteger(e.id.high)) ? "id: integer|Long expected" : null != e.progress && e.hasOwnProperty("progress") && !im.isInteger(e.progress) ? "progress: integer expected" : null != e.mode && e.hasOwnProperty("mode") && !im.isInteger(e.mode) ? "mode: integer expected" : null != e.fontsize && e.hasOwnProperty("fontsize") && !im.isInteger(e.fontsize) ? "fontsize: integer expected" : null != e.color && e.hasOwnProperty("color") && !im.isInteger(e.color) ? "color: integer expected" : null != e.midHash && e.hasOwnProperty("midHash") && !im.isString(e.midHash) ? "midHash: string expected" : null != e.content && e.hasOwnProperty("content") && !im.isString(e.content) ? "content: string expected" : null != e.ctime && e.hasOwnProperty("ctime") && !im.isInteger(e.ctime) && !(e.ctime && im.isInteger(e.ctime.low) && im.isInteger(e.ctime.high)) ? "ctime: integer|Long expected" : null != e.weight && e.hasOwnProperty("weight") && !im.isInteger(e.weight) ? "weight: integer expected" : null != e.action && e.hasOwnProperty("action") && !im.isString(e.action) ? "action: string expected" : null != e.pool && e.hasOwnProperty("pool") && !im.isInteger(e.pool) ? "pool: integer expected" : null != e.idStr && e.hasOwnProperty("idStr") && !im.isString(e.idStr) ? "idStr: string expected" : null != e.attr && e.hasOwnProperty("attr") && !im.isInteger(e.attr) ? "attr: integer expected" : null != e.animation && e.hasOwnProperty("animation") && !im.isString(e.animation) ? "animation: string expected" : null != e.likeNum && e.hasOwnProperty("likeNum") && !im.isInteger(e.likeNum) ? "likeNum: integer expected" : null != e.colorV2 && e.hasOwnProperty("colorV2") && !im.isString(e.colorV2) ? "colorV2: string expected" : null != e.dmTypeV2 && e.hasOwnProperty("dmTypeV2") && !im.isInteger(e.dmTypeV2) ? "dmTypeV2: integer expected" : null;
    }, e.fromObject = function(e, t) {
        if (e instanceof ig.biliproto.community.service.dm.v1.DanmakuElem) return e;
        if (void 0 === t && (t = 0), t > im.recursionLimit) throw Error("max depth exceeded");
        let r = new ig.biliproto.community.service.dm.v1.DanmakuElem();
        return null != e.id && ("object" == typeof e.id ? e.id.low || e.id.high : 0 !== Number(e.id)) && (im.Long ? r.id = im.Long.fromValue(e.id, !1) : "string" == typeof e.id ? r.id = parseInt(e.id, 10) : "number" == typeof e.id ? r.id = e.id : "object" == typeof e.id && (r.id = new im.LongBits(e.id.low >>> 0, e.id.high >>> 0).toNumber())), null != e.progress && 0 !== Number(e.progress) && (r.progress = 0 | e.progress), null != e.mode && 0 !== Number(e.mode) && (r.mode = 0 | e.mode), null != e.fontsize && 0 !== Number(e.fontsize) && (r.fontsize = 0 | e.fontsize), null != e.color && 0 !== Number(e.color) && (r.color = e.color >>> 0), null != e.midHash && ("string" != typeof e.midHash || e.midHash.length) && (r.midHash = String(e.midHash)), null != e.content && ("string" != typeof e.content || e.content.length) && (r.content = String(e.content)), null != e.ctime && ("object" == typeof e.ctime ? e.ctime.low || e.ctime.high : 0 !== Number(e.ctime)) && (im.Long ? r.ctime = im.Long.fromValue(e.ctime, !1) : "string" == typeof e.ctime ? r.ctime = parseInt(e.ctime, 10) : "number" == typeof e.ctime ? r.ctime = e.ctime : "object" == typeof e.ctime && (r.ctime = new im.LongBits(e.ctime.low >>> 0, e.ctime.high >>> 0).toNumber())), null != e.weight && 0 !== Number(e.weight) && (r.weight = 0 | e.weight), null != e.action && ("string" != typeof e.action || e.action.length) && (r.action = String(e.action)), null != e.pool && 0 !== Number(e.pool) && (r.pool = 0 | e.pool), null != e.idStr && ("string" != typeof e.idStr || e.idStr.length) && (r.idStr = String(e.idStr)), null != e.attr && 0 !== Number(e.attr) && (r.attr = 0 | e.attr), null != e.animation && ("string" != typeof e.animation || e.animation.length) && (r.animation = String(e.animation)), null != e.likeNum && 0 !== Number(e.likeNum) && (r.likeNum = e.likeNum >>> 0), null != e.colorV2 && ("string" != typeof e.colorV2 || e.colorV2.length) && (r.colorV2 = String(e.colorV2)), null != e.dmTypeV2 && 0 !== Number(e.dmTypeV2) && (r.dmTypeV2 = e.dmTypeV2 >>> 0), r;
    }, e.toObject = function(e, t, r) {
        if (t || (t = {}), void 0 === r && (r = 0), r > im.recursionLimit) throw Error("max depth exceeded");
        let n = {};
        if (t.defaults) {
            if (im.Long) {
                let e = new im.Long(0, 0, !1);
                n.id = t.longs === String ? e.toString() : t.longs === Number ? e.toNumber() : "undefined" != typeof BigInt && t.longs === BigInt ? e.toBigInt() : e;
            } else n.id = t.longs === String ? "0" : "undefined" != typeof BigInt && t.longs === BigInt ? BigInt("0") : 0;
            if (n.progress = 0, n.mode = 0, n.fontsize = 0, n.color = 0, n.midHash = "", n.content = "", im.Long) {
                let e = new im.Long(0, 0, !1);
                n.ctime = t.longs === String ? e.toString() : t.longs === Number ? e.toNumber() : "undefined" != typeof BigInt && t.longs === BigInt ? e.toBigInt() : e;
            } else n.ctime = t.longs === String ? "0" : "undefined" != typeof BigInt && t.longs === BigInt ? BigInt("0") : 0;
            n.weight = 0, n.action = "", n.pool = 0, n.idStr = "", n.attr = 0, n.animation = "", n.likeNum = 0, n.colorV2 = "", n.dmTypeV2 = 0;
        }
        return null != e.id && e.hasOwnProperty("id") && ("undefined" != typeof BigInt && t.longs === BigInt ? n.id = "number" == typeof e.id ? BigInt(e.id) : im.Long.fromBits(e.id.low >>> 0, e.id.high >>> 0, !1).toBigInt() : "number" == typeof e.id ? n.id = t.longs === String ? String(e.id) : e.id : n.id = t.longs === String ? im.Long.prototype.toString.call(e.id) : t.longs === Number ? new im.LongBits(e.id.low >>> 0, e.id.high >>> 0).toNumber() : e.id), null != e.progress && e.hasOwnProperty("progress") && (n.progress = e.progress), null != e.mode && e.hasOwnProperty("mode") && (n.mode = e.mode), null != e.fontsize && e.hasOwnProperty("fontsize") && (n.fontsize = e.fontsize), null != e.color && e.hasOwnProperty("color") && (n.color = e.color), null != e.midHash && e.hasOwnProperty("midHash") && (n.midHash = e.midHash), null != e.content && e.hasOwnProperty("content") && (n.content = e.content), null != e.ctime && e.hasOwnProperty("ctime") && ("undefined" != typeof BigInt && t.longs === BigInt ? n.ctime = "number" == typeof e.ctime ? BigInt(e.ctime) : im.Long.fromBits(e.ctime.low >>> 0, e.ctime.high >>> 0, !1).toBigInt() : "number" == typeof e.ctime ? n.ctime = t.longs === String ? String(e.ctime) : e.ctime : n.ctime = t.longs === String ? im.Long.prototype.toString.call(e.ctime) : t.longs === Number ? new im.LongBits(e.ctime.low >>> 0, e.ctime.high >>> 0).toNumber() : e.ctime), null != e.weight && e.hasOwnProperty("weight") && (n.weight = e.weight), null != e.action && e.hasOwnProperty("action") && (n.action = e.action), null != e.pool && e.hasOwnProperty("pool") && (n.pool = e.pool), null != e.idStr && e.hasOwnProperty("idStr") && (n.idStr = e.idStr), null != e.attr && e.hasOwnProperty("attr") && (n.attr = e.attr), null != e.animation && e.hasOwnProperty("animation") && (n.animation = e.animation), null != e.likeNum && e.hasOwnProperty("likeNum") && (n.likeNum = e.likeNum), null != e.colorV2 && e.hasOwnProperty("colorV2") && (n.colorV2 = e.colorV2), null != e.dmTypeV2 && e.hasOwnProperty("dmTypeV2") && (n.dmTypeV2 = e.dmTypeV2), n;
    }, e.prototype.toJSON = function() {
        return this.constructor.toObject(this, id.util.toJSONOptions);
    }, e.getTypeUrl = function(e) {
        return void 0 === e && (e = "type.googleapis.com"), e + "/biliproto.community.service.dm.v1.DanmakuElem";
    }, e;
}(), o.Flag = function() {
    function e(e) {
        if (e) for(let t = Object.keys(e), r = 0; r < t.length; ++r)null != e[t[r]] && "__proto__" !== t[r] && (this[t[r]] = e[t[r]]);
    }
    return e.prototype.value = 0, e.prototype.description = "", e.create = function(t) {
        return new e(t);
    }, e.encode = function(e, t, r) {
        if (t || (t = ip.create()), void 0 === r && (r = 0), r > im.recursionLimit) throw Error("max depth exceeded");
        if (null != e.value && Object.hasOwnProperty.call(e, "value") && t.uint32(8).int32(e.value), null != e.description && Object.hasOwnProperty.call(e, "description") && t.uint32(18).string(e.description), null != e.$unknowns && Object.hasOwnProperty.call(e, "$unknowns")) for(let r = 0; r < e.$unknowns.length; ++r)t.raw(e.$unknowns[r]);
        return t;
    }, e.encodeDelimited = function(e, t) {
        return this.encode(e, t && t.len ? t.fork() : t).ldelim();
    }, e.decode = function(e, t, r, n, i) {
        if (e instanceof ih || (e = ih.create(e)), void 0 === n && (n = 0), n > ih.recursionLimit) throw Error("max depth exceeded");
        let o = void 0 === t ? e.len : e.pos + t, a = i || new ig.biliproto.community.service.dm.v1.Flag(), s;
        for(; e.pos < o;){
            let t = e.pos, i = e.tag();
            if (i === r) {
                r = void 0;
                break;
            }
            let o = 7 & i;
            switch(i >>>= 3){
                case 1:
                    if (0 !== o) break;
                    (s = e.int32()) ? a.value = s : delete a.value;
                    continue;
                case 2:
                    if (2 !== o) break;
                    (s = e.string()).length ? a.description = s : delete a.description;
                    continue;
            }
            e.skipType(o, n, i), im.makeProp(a, "$unknowns", !1), (a.$unknowns || (a.$unknowns = [])).push(e.raw(t, e.pos));
        }
        if (void 0 !== r) throw Error("missing end group");
        return a;
    }, e.decodeDelimited = function(e) {
        return e instanceof ih || (e = new ih(e)), this.decode(e, e.uint32());
    }, e.verify = function(e, t) {
        return "object" != typeof e || null === e ? "object expected" : (void 0 === t && (t = 0), t > im.recursionLimit) ? "max depth exceeded" : null != e.value && e.hasOwnProperty("value") && !im.isInteger(e.value) ? "value: integer expected" : null != e.description && e.hasOwnProperty("description") && !im.isString(e.description) ? "description: string expected" : null;
    }, e.fromObject = function(e, t) {
        if (e instanceof ig.biliproto.community.service.dm.v1.Flag) return e;
        if (void 0 === t && (t = 0), t > im.recursionLimit) throw Error("max depth exceeded");
        let r = new ig.biliproto.community.service.dm.v1.Flag();
        return null != e.value && 0 !== Number(e.value) && (r.value = 0 | e.value), null != e.description && ("string" != typeof e.description || e.description.length) && (r.description = String(e.description)), r;
    }, e.toObject = function(e, t, r) {
        if (t || (t = {}), void 0 === r && (r = 0), r > im.recursionLimit) throw Error("max depth exceeded");
        let n = {};
        return t.defaults && (n.value = 0, n.description = ""), null != e.value && e.hasOwnProperty("value") && (n.value = e.value), null != e.description && e.hasOwnProperty("description") && (n.description = e.description), n;
    }, e.prototype.toJSON = function() {
        return this.constructor.toObject(this, id.util.toJSONOptions);
    }, e.getTypeUrl = function(e) {
        return void 0 === e && (e = "type.googleapis.com"), e + "/biliproto.community.service.dm.v1.Flag";
    }, e;
}(), o.DmSegMobileReply = function() {
    function e(e) {
        if (this.elems = [], e) for(let t = Object.keys(e), r = 0; r < t.length; ++r)null != e[t[r]] && "__proto__" !== t[r] && (this[t[r]] = e[t[r]]);
    }
    return e.prototype.elems = im.emptyArray, e.prototype.state = 0, e.prototype.aiFlagForSummary = null, e.create = function(t) {
        return new e(t);
    }, e.encode = function(e, t, r) {
        if (t || (t = ip.create()), void 0 === r && (r = 0), r > im.recursionLimit) throw Error("max depth exceeded");
        if (null != e.elems && e.elems.length) for(let n = 0; n < e.elems.length; ++n)ig.biliproto.community.service.dm.v1.DanmakuElem.encode(e.elems[n], t.uint32(10).fork(), r + 1).ldelim();
        if (null != e.state && Object.hasOwnProperty.call(e, "state") && t.uint32(16).int32(e.state), null != e.aiFlagForSummary && Object.hasOwnProperty.call(e, "aiFlagForSummary") && ig.biliproto.community.service.dm.v1.Flag.encode(e.aiFlagForSummary, t.uint32(26).fork(), r + 1).ldelim(), null != e.$unknowns && Object.hasOwnProperty.call(e, "$unknowns")) for(let r = 0; r < e.$unknowns.length; ++r)t.raw(e.$unknowns[r]);
        return t;
    }, e.encodeDelimited = function(e, t) {
        return this.encode(e, t && t.len ? t.fork() : t).ldelim();
    }, e.decode = function(e, t, r, n, i) {
        if (e instanceof ih || (e = ih.create(e)), void 0 === n && (n = 0), n > ih.recursionLimit) throw Error("max depth exceeded");
        let o = void 0 === t ? e.len : e.pos + t, a = i || new ig.biliproto.community.service.dm.v1.DmSegMobileReply(), s;
        for(; e.pos < o;){
            let t = e.pos, i = e.tag();
            if (i === r) {
                r = void 0;
                break;
            }
            let o = 7 & i;
            switch(i >>>= 3){
                case 1:
                    if (2 !== o) break;
                    a.elems && a.elems.length || (a.elems = []), a.elems.push(ig.biliproto.community.service.dm.v1.DanmakuElem.decode(e, e.uint32(), void 0, n + 1));
                    continue;
                case 2:
                    if (0 !== o) break;
                    (s = e.int32()) ? a.state = s : delete a.state;
                    continue;
                case 3:
                    if (2 !== o) break;
                    a.aiFlagForSummary = ig.biliproto.community.service.dm.v1.Flag.decode(e, e.uint32(), void 0, n + 1, a.aiFlagForSummary);
                    continue;
            }
            e.skipType(o, n, i), im.makeProp(a, "$unknowns", !1), (a.$unknowns || (a.$unknowns = [])).push(e.raw(t, e.pos));
        }
        if (void 0 !== r) throw Error("missing end group");
        return a;
    }, e.decodeDelimited = function(e) {
        return e instanceof ih || (e = new ih(e)), this.decode(e, e.uint32());
    }, e.verify = function(e, t) {
        if ("object" != typeof e || null === e) return "object expected";
        if (void 0 === t && (t = 0), t > im.recursionLimit) return "max depth exceeded";
        if (null != e.elems && e.hasOwnProperty("elems")) {
            if (!Array.isArray(e.elems)) return "elems: array expected";
            for(let r = 0; r < e.elems.length; ++r){
                let n = ig.biliproto.community.service.dm.v1.DanmakuElem.verify(e.elems[r], t + 1);
                if (n) return "elems." + n;
            }
        }
        if (null != e.state && e.hasOwnProperty("state") && !im.isInteger(e.state)) return "state: integer expected";
        if (null != e.aiFlagForSummary && e.hasOwnProperty("aiFlagForSummary")) {
            let r = ig.biliproto.community.service.dm.v1.Flag.verify(e.aiFlagForSummary, t + 1);
            if (r) return "aiFlagForSummary." + r;
        }
        return null;
    }, e.fromObject = function(e, t) {
        if (e instanceof ig.biliproto.community.service.dm.v1.DmSegMobileReply) return e;
        if (void 0 === t && (t = 0), t > im.recursionLimit) throw Error("max depth exceeded");
        let r = new ig.biliproto.community.service.dm.v1.DmSegMobileReply();
        if (e.elems) {
            if (!Array.isArray(e.elems)) throw TypeError(".biliproto.community.service.dm.v1.DmSegMobileReply.elems: array expected");
            r.elems = Array(e.elems.length);
            for(let n = 0; n < e.elems.length; ++n){
                if ("object" != typeof e.elems[n]) throw TypeError(".biliproto.community.service.dm.v1.DmSegMobileReply.elems: object expected");
                r.elems[n] = ig.biliproto.community.service.dm.v1.DanmakuElem.fromObject(e.elems[n], t + 1);
            }
        }
        if (null != e.state && 0 !== Number(e.state) && (r.state = 0 | e.state), null != e.aiFlagForSummary) {
            if ("object" != typeof e.aiFlagForSummary) throw TypeError(".biliproto.community.service.dm.v1.DmSegMobileReply.aiFlagForSummary: object expected");
            r.aiFlagForSummary = ig.biliproto.community.service.dm.v1.Flag.fromObject(e.aiFlagForSummary, t + 1);
        }
        return r;
    }, e.toObject = function(e, t, r) {
        if (t || (t = {}), void 0 === r && (r = 0), r > im.recursionLimit) throw Error("max depth exceeded");
        let n = {};
        if ((t.arrays || t.defaults) && (n.elems = []), t.defaults && (n.state = 0, n.aiFlagForSummary = null), e.elems && e.elems.length) {
            n.elems = Array(e.elems.length);
            for(let i = 0; i < e.elems.length; ++i)n.elems[i] = ig.biliproto.community.service.dm.v1.DanmakuElem.toObject(e.elems[i], t, r + 1);
        }
        return null != e.state && e.hasOwnProperty("state") && (n.state = e.state), null != e.aiFlagForSummary && e.hasOwnProperty("aiFlagForSummary") && (n.aiFlagForSummary = ig.biliproto.community.service.dm.v1.Flag.toObject(e.aiFlagForSummary, t, r + 1)), n;
    }, e.prototype.toJSON = function() {
        return this.constructor.toObject(this, id.util.toJSONOptions);
    }, e.getTypeUrl = function(e) {
        return void 0 === e && (e = "type.googleapis.com"), e + "/biliproto.community.service.dm.v1.DmSegMobileReply";
    }, e;
}(), i.v1 = o, n.dm = i, r.service = n, t.community = r, ig.biliproto = t);
function iy(e) {
    let t = [];
    for(let r = 0; r < e.length; r++){
        let n = e[r];
        n && t.push(n);
    }
    return t;
}
let ib = r9({
    seasonId: rz(),
    aid: rz().optional(),
    cid: rz().optional()
}), iw = r9({
    aid: rQ(),
    cid: rQ(),
    badge: rz(),
    duration: rJ(),
    title: rz(),
    show_title: rz(),
    long_title: rz()
}), i_ = r9({
    code: nu(0),
    result: r9({
        episodes: r8(r4().transform((e)=>iw.safeParse(e).data)).transform((e)=>iy(e))
    })
});
function ix(e, t, r, n, i, o, a) {
    try {
        var s = e[o](a), l = s.value;
    } catch (e) {
        r(e);
        return;
    }
    s.done ? t(l) : Promise.resolve(l).then(n, i);
}
function iO(e) {
    return function() {
        var t = this, r = arguments;
        return new Promise(function(n, i) {
            var o = e.apply(t, r);
            function a(e) {
                ix(o, n, i, a, s, "next", e);
            }
            function s(e) {
                ix(o, n, i, a, s, "throw", e);
            }
            a(void 0);
        });
    };
}
function ik(e, t, r) {
    return t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e;
}
var iS = v(478);
let iP = {
    preserveOrder: !1,
    attributeNamePrefix: '@_',
    attributesGroupName: !1,
    textNodeName: '#text',
    ignoreAttributes: !0,
    removeNSPrefix: !1,
    allowBooleanAttributes: !1,
    parseTagValue: !0,
    parseAttributeValue: !1,
    trimValues: !0,
    cdataPropName: !1,
    numberParseOptions: {
        hex: !0,
        leadingZeros: !0,
        eNotation: !0
    },
    tagValueProcessor: function(e, t) {
        return t;
    },
    attributeValueProcessor: function(e, t) {
        return t;
    },
    stopNodes: [],
    alwaysCreateTextNode: !1,
    isArray: ()=>!1,
    commentPropName: !1,
    unpairedTags: [],
    processEntities: !0,
    htmlEntities: !1,
    ignoreDeclaration: !1,
    ignorePiTags: !1,
    transformTagName: !1,
    transformAttributeName: !1,
    updateTag: function(e, t, r) {
        return e;
    },
    captureMetaData: !1
}, iI = ':A-Za-z_\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD', iE = RegExp('^' + ('[' + iI + '][' + iI) + "\\-.\\d\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$");
function iz(e, t) {
    let r = [], n = t.exec(e);
    for(; n;){
        let i = [];
        i.startIndex = t.lastIndex - n[0].length;
        let o = n.length;
        for(let e = 0; e < o; e++)i.push(n[e]);
        r.push(i), n = t.exec(e);
    }
    return r;
}
let iN = function(e) {
    return null != iE.exec(e);
};
e = "function" != typeof Symbol ? "@@xmlMetadata" : Symbol("XML Node Metadata");
class ij {
    constructor(e){
        this.tagname = e, this.child = [], this[":@"] = {};
    }
    add(e, t) {
        "__proto__" === e && (e = "#__proto__"), this.child.push({
            [e]: t
        });
    }
    addChild(t, r) {
        "__proto__" === t.tagname && (t.tagname = "#__proto__"), t[":@"] && Object.keys(t[":@"]).length > 0 ? this.child.push({
            [t.tagname]: t.child,
            ":@": t[":@"]
        }) : this.child.push({
            [t.tagname]: t.child
        }), void 0 !== r && (this.child[this.child.length - 1][e] = {
            startIndex: r
        });
    }
    static getMetaDataSymbol() {
        return e;
    }
}
let i$ = (e, t)=>{
    for(; t < e.length && /\s/.test(e[t]);)t++;
    return t;
};
function iT(e, t, r) {
    let n = "", i = e[t];
    if ('"' !== i && "'" !== i) throw Error(`Expected quoted string, found "${i}"`);
    for(t++; t < e.length && e[t] !== i;)n += e[t], t++;
    if (e[t] !== i) throw Error(`Unterminated ${r} value`);
    return [
        ++t,
        n
    ];
}
function iA(e, t, r) {
    for(let n = 0; n < t.length; n++)if (t[n] !== e[r + n + 1]) return !1;
    return !0;
}
function iD(e) {
    if (iN(e)) return e;
    throw Error(`Invalid entity name ${e}`);
}
let iC = /^[-+]?0x[a-fA-F0-9]+$/, iM = /^([\-\+])?(0*)([0-9]*(\.[0-9]*)?)$/, iB = {
    hex: !0,
    leadingZeros: !0,
    decimalPoint: "\.",
    eNotation: !0
}, iF = /^([-+])?(0*)(\d*(\.\d*)?[eE][-\+]?\d+)$/;
class iL {
    constructor(e){
        var t;
        this.options = e, this.currentNode = null, this.tagsNodeStack = [], this.docTypeEntities = {}, this.lastEntities = {
            apos: {
                regex: /&(apos|#39|#x27);/g,
                val: "'"
            },
            gt: {
                regex: /&(gt|#62|#x3E);/g,
                val: ">"
            },
            lt: {
                regex: /&(lt|#60|#x3C);/g,
                val: "<"
            },
            quot: {
                regex: /&(quot|#34|#x22);/g,
                val: "\""
            }
        }, this.ampEntity = {
            regex: /&(amp|#38|#x26);/g,
            val: "&"
        }, this.htmlEntities = {
            space: {
                regex: /&(nbsp|#160);/g,
                val: " "
            },
            cent: {
                regex: /&(cent|#162);/g,
                val: "¢"
            },
            pound: {
                regex: /&(pound|#163);/g,
                val: "£"
            },
            yen: {
                regex: /&(yen|#165);/g,
                val: "¥"
            },
            euro: {
                regex: /&(euro|#8364);/g,
                val: "€"
            },
            copyright: {
                regex: /&(copy|#169);/g,
                val: "©"
            },
            reg: {
                regex: /&(reg|#174);/g,
                val: "®"
            },
            inr: {
                regex: /&(inr|#8377);/g,
                val: "₹"
            },
            num_dec: {
                regex: /&#([0-9]{1,7});/g,
                val: (e, t)=>String.fromCodePoint(Number.parseInt(t, 10))
            },
            num_hex: {
                regex: /&#x([0-9a-fA-F]{1,6});/g,
                val: (e, t)=>String.fromCodePoint(Number.parseInt(t, 16))
            }
        }, this.addExternalEntities = iZ, this.parseXml = iH, this.parseTextData = iR, this.resolveNameSpace = iU, this.buildAttributesMap = iV, this.isItStopNode = iY, this.replaceEntitiesValue = iK, this.readStopNodeData = iQ, this.saveTextToParentTag = iG, this.addChild = iW, this.ignoreAttributesFn = 'function' == typeof (t = this.options.ignoreAttributes) ? t : Array.isArray(t) ? (e)=>{
            for (let r of t)if ('string' == typeof r && e === r || r instanceof RegExp && r.test(e)) return !0;
        } : ()=>!1;
    }
}
function iZ(e) {
    let t = Object.keys(e);
    for(let r = 0; r < t.length; r++){
        let n = t[r];
        this.lastEntities[n] = {
            regex: RegExp("&" + n + ";", "g"),
            val: e[n]
        };
    }
}
function iR(e, t, r, n, i, o, a) {
    if (void 0 !== e && (this.options.trimValues && !n && (e = e.trim()), e.length > 0)) {
        a || (e = this.replaceEntitiesValue(e));
        let n = this.options.tagValueProcessor(t, e, r, i, o);
        return null == n ? e : typeof n != typeof e || n !== e ? n : this.options.trimValues || e.trim() === e ? i0(e, this.options.parseTagValue, this.options.numberParseOptions) : e;
    }
}
function iU(e) {
    if (this.options.removeNSPrefix) {
        let t = e.split(':'), r = '/' === e.charAt(0) ? '/' : '';
        if ('xmlns' === t[0]) return '';
        2 === t.length && (e = r + t[1]);
    }
    return e;
}
let iq = RegExp('([^\\s=]+)\\s*(=\\s*([\'"])([\\s\\S]*?)\\3)?', 'gm');
function iV(e, t, r) {
    if (!0 !== this.options.ignoreAttributes && 'string' == typeof e) {
        let r = iz(e, iq), n = r.length, i = {};
        for(let e = 0; e < n; e++){
            let n = this.resolveNameSpace(r[e][1]);
            if (this.ignoreAttributesFn(n, t)) continue;
            let o = r[e][4], a = this.options.attributeNamePrefix + n;
            if (n.length) if (this.options.transformAttributeName && (a = this.options.transformAttributeName(a)), "__proto__" === a && (a = "#__proto__"), void 0 !== o) {
                this.options.trimValues && (o = o.trim()), o = this.replaceEntitiesValue(o);
                let e = this.options.attributeValueProcessor(n, o, t);
                null == e ? i[a] = o : typeof e != typeof o || e !== o ? i[a] = e : i[a] = i0(o, this.options.parseAttributeValue, this.options.numberParseOptions);
            } else this.options.allowBooleanAttributes && (i[a] = !0);
        }
        if (Object.keys(i).length) {
            if (this.options.attributesGroupName) {
                let e = {};
                return e[this.options.attributesGroupName] = i, e;
            }
            return i;
        }
    }
}
let iH = function(e) {
    e = e.replace(/\r\n?/g, "\n");
    let t = new ij('!xml'), r = t, n = "", i = "";
    for(let o = 0; o < e.length; o++)if ('<' === e[o]) if ('/' === e[o + 1]) {
        let t = iJ(e, ">", o, "Closing Tag is not closed."), a = e.substring(o + 2, t).trim();
        if (this.options.removeNSPrefix) {
            let e = a.indexOf(":");
            -1 !== e && (a = a.substr(e + 1));
        }
        this.options.transformTagName && (a = this.options.transformTagName(a)), r && (n = this.saveTextToParentTag(n, r, i));
        let s = i.substring(i.lastIndexOf(".") + 1);
        if (a && -1 !== this.options.unpairedTags.indexOf(a)) throw Error(`Unpaired tag can not be used as closing tag: </${a}>`);
        let l = 0;
        s && -1 !== this.options.unpairedTags.indexOf(s) ? (l = i.lastIndexOf('.', i.lastIndexOf('.') - 1), this.tagsNodeStack.pop()) : l = i.lastIndexOf("."), i = i.substring(0, l), r = this.tagsNodeStack.pop(), n = "", o = t;
    } else if ('?' === e[o + 1]) {
        let t = iX(e, o, !1, "?>");
        if (!t) throw Error("Pi Tag is not closed.");
        if (n = this.saveTextToParentTag(n, r, i), this.options.ignoreDeclaration && "?xml" === t.tagName || this.options.ignorePiTags) ;
        else {
            let e = new ij(t.tagName);
            e.add(this.options.textNodeName, ""), t.tagName !== t.tagExp && t.attrExpPresent && (e[":@"] = this.buildAttributesMap(t.tagExp, i, t.tagName)), this.addChild(r, e, i, o);
        }
        o = t.closeIndex + 1;
    } else if ('!--' === e.substr(o + 1, 3)) {
        let t = iJ(e, "-->", o + 4, "Comment is not closed.");
        if (this.options.commentPropName) {
            let a = e.substring(o + 4, t - 2);
            n = this.saveTextToParentTag(n, r, i), r.add(this.options.commentPropName, [
                {
                    [this.options.textNodeName]: a
                }
            ]);
        }
        o = t;
    } else if ('!D' === e.substr(o + 1, 2)) {
        let t = function(e, t) {
            let r = {};
            if ('O' === e[t + 3] && 'C' === e[t + 4] && 'T' === e[t + 5] && 'Y' === e[t + 6] && 'P' === e[t + 7] && 'E' === e[t + 8]) {
                t += 9;
                let n = 1, i = !1, o = !1;
                for(; t < e.length; t++)if ('<' !== e[t] || o) if ('>' === e[t]) {
                    if (o ? "-" === e[t - 1] && "-" === e[t - 2] && (o = !1, n--) : n--, 0 === n) break;
                } else '[' === e[t] ? i = !0 : e[t];
                else {
                    if (i && iA(e, "!ENTITY", t)) {
                        let n, i;
                        t += 7, [n, i, t] = function(e, t) {
                            t = i$(e, t);
                            let r = "";
                            for(; t < e.length && !/\s/.test(e[t]) && '"' !== e[t] && "'" !== e[t];)r += e[t], t++;
                            if (iD(r), t = i$(e, t), "SYSTEM" === e.substring(t, t + 6).toUpperCase()) throw Error("External entities are not supported");
                            if ("%" === e[t]) throw Error("Parameter entities are not supported");
                            let n = "";
                            return [t, n] = iT(e, t, "entity"), [
                                r,
                                n,
                                --t
                            ];
                        }(e, t + 1), -1 === i.indexOf("&") && (r[n] = {
                            regx: RegExp(`&${n};`, "g"),
                            val: i
                        });
                    } else if (i && iA(e, "!ELEMENT", t)) {
                        let { index: r } = function(e, t) {
                            t = i$(e, t);
                            let r = "";
                            for(; t < e.length && !/\s/.test(e[t]);)r += e[t], t++;
                            if (!iD(r)) throw Error(`Invalid element name: "${r}"`);
                            t = i$(e, t);
                            let n = "";
                            if ("E" === e[t] && iA(e, "MPTY", t)) t += 4;
                            else if ("A" === e[t] && iA(e, "NY", t)) t += 2;
                            else if ("(" === e[t]) {
                                for(t++; t < e.length && ")" !== e[t];)n += e[t], t++;
                                if (")" !== e[t]) throw Error("Unterminated content model");
                            } else throw Error(`Invalid Element Expression, found "${e[t]}"`);
                            return {
                                elementName: r,
                                contentModel: n.trim(),
                                index: t
                            };
                        }(e, (t += 8) + 1);
                        t = r;
                    } else if (i && iA(e, "!ATTLIST", t)) t += 8;
                    else if (i && iA(e, "!NOTATION", t)) {
                        let { index: r } = function(e, t) {
                            t = i$(e, t);
                            let r = "";
                            for(; t < e.length && !/\s/.test(e[t]);)r += e[t], t++;
                            iD(r), t = i$(e, t);
                            let n = e.substring(t, t + 6).toUpperCase();
                            if ("SYSTEM" !== n && "PUBLIC" !== n) throw Error(`Expected SYSTEM or PUBLIC, found "${n}"`);
                            t += n.length, t = i$(e, t);
                            let i = null, o = null;
                            if ("PUBLIC" === n) [t, i] = iT(e, t, "publicIdentifier"), t = i$(e, t), ('"' === e[t] || "'" === e[t]) && ([t, o] = iT(e, t, "systemIdentifier"));
                            else if ("SYSTEM" === n && ([t, o] = iT(e, t, "systemIdentifier"), !o)) throw Error("Missing mandatory system identifier for SYSTEM notation");
                            return {
                                notationName: r,
                                publicIdentifier: i,
                                systemIdentifier: o,
                                index: --t
                            };
                        }(e, (t += 9) + 1);
                        t = r;
                    } else if (iA(e, "!--", t)) o = !0;
                    else throw Error("Invalid DOCTYPE");
                    n++;
                }
                if (0 !== n) throw Error("Unclosed DOCTYPE");
            } else throw Error("Invalid Tag instead of DOCTYPE");
            return {
                entities: r,
                i: t
            };
        }(e, o);
        this.docTypeEntities = t.entities, o = t.i;
    } else if ('![' === e.substr(o + 1, 2)) {
        let t = iJ(e, "]]>", o, "CDATA is not closed.") - 2, a = e.substring(o + 9, t);
        n = this.saveTextToParentTag(n, r, i);
        let s = this.parseTextData(a, r.tagname, i, !0, !1, !0, !0);
        void 0 == s && (s = ""), this.options.cdataPropName ? r.add(this.options.cdataPropName, [
            {
                [this.options.textNodeName]: a
            }
        ]) : r.add(this.options.textNodeName, s), o = t + 2;
    } else {
        let a = iX(e, o, this.options.removeNSPrefix), s = a.tagName, l = a.rawTagName, u = a.tagExp, c = a.attrExpPresent, d = a.closeIndex;
        this.options.transformTagName && (s = this.options.transformTagName(s)), r && n && '!xml' !== r.tagname && (n = this.saveTextToParentTag(n, r, i, !1));
        let h = r;
        h && -1 !== this.options.unpairedTags.indexOf(h.tagname) && (r = this.tagsNodeStack.pop(), i = i.substring(0, i.lastIndexOf("."))), s !== t.tagname && (i += i ? "." + s : s);
        let f = o;
        if (this.isItStopNode(this.options.stopNodes, i, s)) {
            let t = "";
            if (u.length > 0 && u.lastIndexOf("/") === u.length - 1) "/" === s[s.length - 1] ? (s = s.substr(0, s.length - 1), i = i.substr(0, i.length - 1), u = s) : u = u.substr(0, u.length - 1), o = a.closeIndex;
            else if (-1 !== this.options.unpairedTags.indexOf(s)) o = a.closeIndex;
            else {
                let r = this.readStopNodeData(e, l, d + 1);
                if (!r) throw Error(`Unexpected end of ${l}`);
                o = r.i, t = r.tagContent;
            }
            let n = new ij(s);
            s !== u && c && (n[":@"] = this.buildAttributesMap(u, i, s)), t && (t = this.parseTextData(t, s, i, !0, c, !0, !0)), i = i.substr(0, i.lastIndexOf(".")), n.add(this.options.textNodeName, t), this.addChild(r, n, i, f);
        } else {
            if (u.length > 0 && u.lastIndexOf("/") === u.length - 1) {
                "/" === s[s.length - 1] ? (s = s.substr(0, s.length - 1), i = i.substr(0, i.length - 1), u = s) : u = u.substr(0, u.length - 1), this.options.transformTagName && (s = this.options.transformTagName(s));
                let e = new ij(s);
                s !== u && c && (e[":@"] = this.buildAttributesMap(u, i, s)), this.addChild(r, e, i, f), i = i.substr(0, i.lastIndexOf("."));
            } else {
                let e = new ij(s);
                this.tagsNodeStack.push(r), s !== u && c && (e[":@"] = this.buildAttributesMap(u, i, s)), this.addChild(r, e, i, f), r = e;
            }
            n = "", o = d;
        }
    }
    else n += e[o];
    return t.child;
};
function iW(e, t, r, n) {
    this.options.captureMetaData || (n = void 0);
    let i = this.options.updateTag(t.tagname, r, t[":@"]);
    !1 === i || ("string" == typeof i && (t.tagname = i), e.addChild(t, n));
}
let iK = function(e) {
    if (this.options.processEntities) {
        for(let t in this.docTypeEntities){
            let r = this.docTypeEntities[t];
            e = e.replace(r.regx, r.val);
        }
        for(let t in this.lastEntities){
            let r = this.lastEntities[t];
            e = e.replace(r.regex, r.val);
        }
        if (this.options.htmlEntities) for(let t in this.htmlEntities){
            let r = this.htmlEntities[t];
            e = e.replace(r.regex, r.val);
        }
        e = e.replace(this.ampEntity.regex, this.ampEntity.val);
    }
    return e;
};
function iG(e, t, r, n) {
    return e && (void 0 === n && (n = 0 === t.child.length), void 0 !== (e = this.parseTextData(e, t.tagname, r, !1, !!t[":@"] && 0 !== Object.keys(t[":@"]).length, n)) && "" !== e && t.add(this.options.textNodeName, e), e = ""), e;
}
function iY(e, t, r) {
    let n = "*." + r;
    for(let r in e){
        let i = e[r];
        if (n === i || t === i) return !0;
    }
    return !1;
}
function iJ(e, t, r, n) {
    let i = e.indexOf(t, r);
    if (-1 !== i) return i + t.length - 1;
    throw Error(n);
}
function iX(e, t, r, n = ">") {
    let i = function(e, t, r = ">") {
        let n, i = "";
        for(let o = t; o < e.length; o++){
            let t = e[o];
            if (n) t === n && (n = "");
            else if ('"' === t || "'" === t) n = t;
            else if (t === r[0]) {
                if (!r[1]) return {
                    data: i,
                    index: o
                };
                else if (e[o + 1] === r[1]) return {
                    data: i,
                    index: o
                };
            } else '\t' === t && (t = " ");
            i += t;
        }
    }(e, t + 1, n);
    if (!i) return;
    let o = i.data, a = i.index, s = o.search(/\s/), l = o, u = !0;
    -1 !== s && (l = o.substring(0, s), o = o.substring(s + 1).trimStart());
    let c = l;
    if (r) {
        let e = l.indexOf(":");
        -1 !== e && (u = (l = l.substr(e + 1)) !== i.data.substr(e + 1));
    }
    return {
        tagName: l,
        tagExp: o,
        closeIndex: a,
        attrExpPresent: u,
        rawTagName: c
    };
}
function iQ(e, t, r) {
    let n = r, i = 1;
    for(; r < e.length; r++)if ("<" === e[r]) if ("/" === e[r + 1]) {
        let o = iJ(e, ">", r, `${t} is not closed`);
        if (e.substring(r + 2, o).trim() === t && 0 == --i) return {
            tagContent: e.substring(n, r),
            i: o
        };
        r = o;
    } else if ('?' === e[r + 1]) r = iJ(e, "?>", r + 1, "StopNode is not closed.");
    else if ('!--' === e.substr(r + 1, 3)) r = iJ(e, "-->", r + 3, "StopNode is not closed.");
    else if ('![' === e.substr(r + 1, 2)) r = iJ(e, "]]>", r, "StopNode is not closed.") - 2;
    else {
        let n = iX(e, r, '>');
        n && ((n && n.tagName) === t && "/" !== n.tagExp[n.tagExp.length - 1] && i++, r = n.closeIndex);
    }
}
function i0(e, t, r) {
    if (t && 'string' == typeof e) {
        let t = e.trim();
        return 'true' === t || 'false' !== t && function(e, t = {}) {
            if (t = Object.assign({}, iB, t), !e || "string" != typeof e) return e;
            let r = e.trim();
            if (void 0 !== t.skipLike && t.skipLike.test(r)) return e;
            {
                if ("0" === e) return 0;
                if (t.hex && iC.test(r)) {
                    var n, i = r;
                    if (parseInt) return parseInt(i, 16);
                    if (Number.parseInt) return Number.parseInt(i, 16);
                    if (window && window.parseInt) return window.parseInt(i, 16);
                    throw Error("parseInt, Number.parseInt, window.parseInt are not supported");
                }
                if (-1 !== r.search(/.+[eE].+/)) return function(e, t, r) {
                    if (!r.eNotation) return e;
                    let n = t.match(iF);
                    if (!n) return e;
                    {
                        let i = n[1] || "", o = -1 === n[3].indexOf("e") ? "E" : "e", a = n[2], s = i ? e[a.length + 1] === o : e[a.length] === o;
                        return a.length > 1 && s ? e : 1 === a.length && (n[3].startsWith(`.${o}`) || n[3][0] === o) ? Number(t) : r.leadingZeros && !s ? Number(t = (n[1] || "") + n[3]) : e;
                    }
                }(e, r, t);
                let o = iM.exec(r);
                if (!o) return e;
                {
                    let i = o[1] || "", a = o[2], s = ((n = o[3]) && -1 !== n.indexOf(".") && ("." === (n = n.replace(/0+$/, "")) ? n = "0" : "." === n[0] ? n = "0" + n : "." === n[n.length - 1] && (n = n.substring(0, n.length - 1))), n), l = i ? "." === e[a.length + 1] : "." === e[a.length];
                    if (!t.leadingZeros && (a.length > 1 || 1 === a.length && !l)) return e;
                    {
                        let n = Number(r), o = String(n);
                        if (0 === n) return n;
                        if (-1 !== o.search(/[eE]/)) if (t.eNotation) return n;
                        else return e;
                        if (-1 !== r.indexOf(".")) if ("0" === o) return n;
                        else if (o === s) return n;
                        else if (o === `${i}${s}`) return n;
                        else return e;
                        let l = a ? s : r;
                        return a ? l === o || i + l === o ? n : e : l === o || l === i + o ? n : e;
                    }
                }
            }
        }(e, r);
    }
    return void 0 !== e ? e : '';
}
let i1 = ij.getMetaDataSymbol(), i2 = {
    allowBooleanAttributes: !1,
    unpairedTags: []
};
function i3(e) {
    return ' ' === e || '\t' === e || '\n' === e || '\r' === e;
}
function i4(e, t) {
    let r = t;
    for(; t < e.length; t++)if ('?' == e[t] || ' ' == e[t]) {
        let n = e.substr(r, t - r);
        if (t > 5 && 'xml' === n) return i7('InvalidXml', 'XML declaration allowed only at the start of the document.', i9(e, t));
        if ('?' != e[t] || '>' != e[t + 1]) continue;
        t++;
        break;
    }
    return t;
}
function i6(e, t) {
    if (e.length > t + 5 && '-' === e[t + 1] && '-' === e[t + 2]) {
        for(t += 3; t < e.length; t++)if ('-' === e[t] && '-' === e[t + 1] && '>' === e[t + 2]) {
            t += 2;
            break;
        }
    } else if (e.length > t + 8 && 'D' === e[t + 1] && 'O' === e[t + 2] && 'C' === e[t + 3] && 'T' === e[t + 4] && 'Y' === e[t + 5] && 'P' === e[t + 6] && 'E' === e[t + 7]) {
        let r = 1;
        for(t += 8; t < e.length; t++)if ('<' === e[t]) r++;
        else if ('>' === e[t] && 0 == --r) break;
    } else if (e.length > t + 9 && '[' === e[t + 1] && 'C' === e[t + 2] && 'D' === e[t + 3] && 'A' === e[t + 4] && 'T' === e[t + 5] && 'A' === e[t + 6] && '[' === e[t + 7]) {
        for(t += 8; t < e.length; t++)if (']' === e[t] && ']' === e[t + 1] && '>' === e[t + 2]) {
            t += 2;
            break;
        }
    }
    return t;
}
let i5 = RegExp('(\\s*)([^\\s=]+)(\\s*=)?(\\s*([\'"])(([\\s\\S])*?)\\5)?', 'g');
function i8(e, t) {
    let r = iz(e, i5), n = {};
    for(let e = 0; e < r.length; e++){
        if (0 === r[e][1].length) return i7('InvalidAttr', "Attribute '" + r[e][2] + "' has no space in starting.", oe(r[e]));
        if (void 0 !== r[e][3] && void 0 === r[e][4]) return i7('InvalidAttr', "Attribute '" + r[e][2] + "' is without value.", oe(r[e]));
        if (void 0 === r[e][3] && !t.allowBooleanAttributes) return i7('InvalidAttr', "boolean attribute '" + r[e][2] + "' is not allowed.", oe(r[e]));
        let i = r[e][2];
        if (!iN(i)) return i7('InvalidAttr', "Attribute '" + i + "' is an invalid name.", oe(r[e]));
        if (n.hasOwnProperty(i)) return i7('InvalidAttr', "Attribute '" + i + "' is repeated.", oe(r[e]));
        n[i] = 1;
    }
    return !0;
}
function i7(e, t, r) {
    return {
        err: {
            code: e,
            msg: t,
            line: r.line || r,
            col: r.col
        }
    };
}
function i9(e, t) {
    let r = e.substring(0, t).split(/\r?\n/);
    return {
        line: r.length,
        col: r[r.length - 1].length + 1
    };
}
function oe(e) {
    return e.startIndex + e[1].length;
}
class ot {
    constructor(e){
        this.externalEntities = {}, this.options = Object.assign({}, iP, e);
    }
    parse(e, t) {
        if ("string" == typeof e) ;
        else if (e.toString) e = e.toString();
        else throw Error("XML data is accepted in String or Bytes[] form.");
        if (t) {
            !0 === t && (t = {});
            let r = function(e, t) {
                t = Object.assign({}, i2, t);
                let r = [], n = !1, i = !1;
                '\ufeff' === e[0] && (e = e.substr(1));
                for(let o = 0; o < e.length; o++)if ('<' === e[o] && '?' === e[o + 1]) {
                    if (o += 2, (o = i4(e, o)).err) return o;
                } else if ('<' === e[o]) {
                    let a = o;
                    if ('!' === e[++o]) {
                        o = i6(e, o);
                        continue;
                    }
                    {
                        let s = !1;
                        '/' === e[o] && (s = !0, o++);
                        let l = '';
                        for(; o < e.length && '>' !== e[o] && ' ' !== e[o] && '\t' !== e[o] && '\n' !== e[o] && '\r' !== e[o]; o++)l += e[o];
                        if ('/' === (l = l.trim())[l.length - 1] && (l = l.substring(0, l.length - 1), o--), !iN(l)) return i7('InvalidTag', 0 === l.trim().length ? "Invalid space after '<'." : "Tag '" + l + "' is an invalid name.", i9(e, o));
                        let u = function(e, t) {
                            let r = '', n = '', i = !1;
                            for(; t < e.length; t++){
                                if ('"' === e[t] || "'" === e[t]) '' === n ? n = e[t] : n !== e[t] || (n = '');
                                else if ('>' === e[t] && '' === n) {
                                    i = !0;
                                    break;
                                }
                                r += e[t];
                            }
                            return '' === n && {
                                value: r,
                                index: t,
                                tagClosed: i
                            };
                        }(e, o);
                        if (!1 === u) return i7('InvalidAttr', "Attributes for '" + l + "' have open quote.", i9(e, o));
                        let c = u.value;
                        if (o = u.index, '/' === c[c.length - 1]) {
                            let r = o - c.length, i = i8(c = c.substring(0, c.length - 1), t);
                            if (!0 !== i) return i7(i.err.code, i.err.msg, i9(e, r + i.err.line));
                            n = !0;
                        } else if (s) if (!u.tagClosed) return i7('InvalidTag', "Closing tag '" + l + "' doesn't have proper closing.", i9(e, o));
                        else {
                            if (c.trim().length > 0) return i7('InvalidTag', "Closing tag '" + l + "' can't have attributes or invalid starting.", i9(e, a));
                            if (0 === r.length) return i7('InvalidTag', "Closing tag '" + l + "' has not been opened.", i9(e, a));
                            let t = r.pop();
                            if (l !== t.tagName) {
                                let r = i9(e, t.tagStartPos);
                                return i7('InvalidTag', "Expected closing tag '" + t.tagName + "' (opened in line " + r.line + ", col " + r.col + ") instead of closing tag '" + l + "'.", i9(e, a));
                            }
                            0 == r.length && (i = !0);
                        }
                        else {
                            let s = i8(c, t);
                            if (!0 !== s) return i7(s.err.code, s.err.msg, i9(e, o - c.length + s.err.line));
                            if (!0 === i) return i7('InvalidXml', 'Multiple possible root nodes found.', i9(e, o));
                            -1 !== t.unpairedTags.indexOf(l) || r.push({
                                tagName: l,
                                tagStartPos: a
                            }), n = !0;
                        }
                        for(o++; o < e.length; o++)if ('<' === e[o]) if ('!' === e[o + 1]) {
                            o = i6(e, ++o);
                            continue;
                        } else if ('?' === e[o + 1]) {
                            if ((o = i4(e, ++o)).err) return o;
                        } else break;
                        else if ('&' === e[o]) {
                            let t = function(e, t) {
                                if (';' === e[++t]) return -1;
                                if ('#' === e[t]) {
                                    var r = ++t;
                                    let n = /\d/;
                                    for('x' === e[r] && (r++, n = /[\da-fA-F]/); r < e.length; r++){
                                        if (';' === e[r]) return r;
                                        if (!e[r].match(n)) break;
                                    }
                                    return -1;
                                }
                                let n = 0;
                                for(; t < e.length; t++, n++)if (!e[t].match(/\w/) || !(n < 20)) {
                                    if (';' === e[t]) break;
                                    return -1;
                                }
                                return t;
                            }(e, o);
                            if (-1 == t) return i7('InvalidChar', "char '&' is not expected.", i9(e, o));
                            o = t;
                        } else if (!0 === i && !i3(e[o])) return i7('InvalidXml', "Extra text at the end", i9(e, o));
                        '<' === e[o] && o--;
                    }
                } else {
                    if (i3(e[o])) continue;
                    return i7('InvalidChar', "char '" + e[o] + "' is not expected.", i9(e, o));
                }
                return n ? 1 == r.length ? i7('InvalidTag', "Unclosed tag '" + r[0].tagName + "'.", i9(e, r[0].tagStartPos)) : !(r.length > 0) || i7('InvalidXml', "Invalid '" + JSON.stringify(r.map((e)=>e.tagName), null, 4).replace(/\r?\n/g, '') + "' found.", {
                    line: 1,
                    col: 1
                }) : i7('InvalidXml', 'Start tag expected.', 1);
            }(e, t);
            if (!0 !== r) throw Error(`${r.err.msg}:${r.err.line}:${r.err.col}`);
        }
        let r = new iL(this.options);
        r.addExternalEntities(this.externalEntities);
        let n = r.parseXml(e);
        return this.options.preserveOrder || void 0 === n ? n : function e(t, r, n) {
            let i, o = {};
            for(let a = 0; a < t.length; a++){
                let s = t[a], l = function(e) {
                    let t = Object.keys(e);
                    for(let e = 0; e < t.length; e++){
                        let r = t[e];
                        if (":@" !== r) return r;
                    }
                }(s), u = "";
                if (u = void 0 === n ? l : n + "." + l, l === r.textNodeName) void 0 === i ? i = s[l] : i += "" + s[l];
                else if (void 0 === l) continue;
                else if (s[l]) {
                    let t = e(s[l], r, u), n = function(e, t) {
                        let { textNodeName: r } = t, n = Object.keys(e).length;
                        return 0 === n || 1 === n && (!!e[r] || "boolean" == typeof e[r] || 0 === e[r]);
                    }(t, r);
                    void 0 !== s[i1] && (t[i1] = s[i1]), s[":@"] ? function(e, t, r, n) {
                        if (t) {
                            let i = Object.keys(t), o = i.length;
                            for(let a = 0; a < o; a++){
                                let o = i[a];
                                n.isArray(o, r + "." + o, !0, !0) ? e[o] = [
                                    t[o]
                                ] : e[o] = t[o];
                            }
                        }
                    }(t, s[":@"], u, r) : 1 !== Object.keys(t).length || void 0 === t[r.textNodeName] || r.alwaysCreateTextNode ? 0 === Object.keys(t).length && (r.alwaysCreateTextNode ? t[r.textNodeName] = "" : t = "") : t = t[r.textNodeName], void 0 !== o[l] && o.hasOwnProperty(l) ? (Array.isArray(o[l]) || (o[l] = [
                        o[l]
                    ]), o[l].push(t)) : r.isArray(l, u, n) ? o[l] = [
                        t
                    ] : o[l] = t;
                }
            }
            return "string" == typeof i ? i.length > 0 && (o[r.textNodeName] = i) : void 0 !== i && (o[r.textNodeName] = i), o;
        }(n, this.options);
    }
    addEntity(e, t) {
        if (-1 !== t.indexOf("&")) throw Error("Entity value can't have '&'");
        if (-1 !== e.indexOf("&") || -1 !== e.indexOf(";")) throw Error("An entity must be set without '&' and ';'. Eg. use '#xD' for '&#xD;'");
        if ("&" === t) throw Error("An entity with value '&' is not permitted");
        this.externalEntities[e] = t;
    }
    static getMetaDataSymbol() {
        return ij.getMetaDataSymbol();
    }
}
let or = r9({
    entityId: rz(),
    episodeId: rz().optional()
}), on = r9({
    page_url: rz(),
    short_display_name: rz().optional(),
    title: rz(),
    mark_type_show: rQ().optional()
}).transform((e)=>{
    var t, r, n, i;
    let o = null != (r = null == (t = e.page_url.match(/v_(\S+)\.html/)) ? void 0 : t[1]) ? r : "";
    return n = function(e) {
        for(var t = 1; t < arguments.length; t++){
            var r = null != arguments[t] ? arguments[t] : {}, n = Object.keys(r);
            "function" == typeof Object.getOwnPropertySymbols && (n = n.concat(Object.getOwnPropertySymbols(r).filter(function(e) {
                return Object.getOwnPropertyDescriptor(r, e).enumerable;
            }))), n.forEach(function(t) {
                var n;
                n = r[t], t in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n;
            });
        }
        return e;
    }({}, e), i = i = {
        videoId: o
    }, Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(i)) : (function(e, t) {
        var r = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var n = Object.getOwnPropertySymbols(e);
            r.push.apply(r, n);
        }
        return r;
    })(Object(i)).forEach(function(e) {
        Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(i, e));
    }), n;
}), oi = (e)=>{
    let t = on.safeParse(e);
    return t.success ? t.data : null;
}, oo = r9({
    bk_id: nu("selector_bk"),
    bk_type: nu("album_episodes"),
    data: r9({
        data: r8(r4().transform((e)=>{
            var t;
            return null != (t = r9({
                videos: r9({
                    feature_paged: no(new r2({
                        type: "any"
                    }), r8(r4()))
                })
            }).safeParse(e).data) ? t : null;
        })).transform((e)=>{
            var t, r;
            let n = [];
            for (let i of e)if (i) for (let e of Object.values(null != (r = null == (t = i.videos) ? void 0 : t.feature_paged) ? r : {}))for (let t of e){
                let e = oi(t);
                e && n.push(e);
            }
            return n;
        })
    })
}), oa = r9({
    bk_id: nu("source_selector_bk"),
    bk_type: nu("video_list"),
    data: r9({
        data: r8(r4().transform((e)=>{
            let t = r9({
                videos: r8(r4().transform((e)=>{
                    var t;
                    return null != (t = r9({
                        data: r8(r4())
                    }).safeParse(e).data) ? t : null;
                }))
            }).safeParse(e);
            if (!t.success) return [];
            let r = [];
            for (let e of t.data.videos)if (e) for (let t of e.data){
                let e = oi(t);
                e && r.push(e);
            }
            return r;
        })).transform((e)=>e.flat())
    })
}), os = nr([
    oo,
    r9({
        bk_id: nu("film_feature_bk"),
        bk_type: nu("video_list"),
        data: r9({
            data: r9({
                videos: r8(r4())
            }).transform((e)=>iy(e.videos.map(oi)))
        })
    }),
    oa
]).transform((e)=>e.data.data), ol = r9({
    status_code: rJ(),
    data: r9({
        template: r9({
            tabs: r8(r9({
                tab_id: rz(),
                tab_title: rz(),
                blocks: r8(r4())
            }))
        })
    }).optional()
}).transform((e)=>{
    var t, r;
    let n = [];
    for (let i of null != (r = null == (t = e.data) ? void 0 : t.template.tabs) ? r : [])for (let e of i.blocks){
        let { success: t, data: r } = os.safeParse(e);
        t && (n = n.concat(r));
    }
    return n;
}), ou = r9({
    data: r9({
        tvId: rQ(),
        albumId: rQ(),
        durationSec: rQ()
    })
}), oc = r9({
    int: rJ(),
    list: r9({
        bulletInfo: r8(r4().transform((e)=>r9({
                contentId: rz(),
                content: rz(),
                likeCount: r4().optional(),
                showTime: rJ(),
                color: rz().optional().default(nV).transform((e)=>parseInt(e, 16))
            }).transform((e)=>n4.safeParse({
                    id: e.contentId.toString(),
                    timestamp: e.showTime,
                    color: e.color,
                    content: e.content,
                    likeCount: e.likeCount
                }).data).safeParse(e).data)).transform((e)=>iy(e))
    })
}), od = r9({
    danmu: ne({
        data: r9({
            entry: r8(r4().transform((e)=>{
                var t;
                return null == (t = oc.safeParse(e).data) ? void 0 : t.list.bulletInfo;
            })).transform((e)=>iy(e.flat()))
        })
    })
}).transform((e)=>e.danmu.data.entry);
function oh(e, t, r, n, i, o, a) {
    try {
        var s = e[o](a), l = s.value;
    } catch (e) {
        r(e);
        return;
    }
    s.done ? t(l) : Promise.resolve(l).then(n, i);
}
function of(e) {
    return function() {
        var t = this, r = arguments;
        return new Promise(function(n, i) {
            var o = e.apply(t, r);
            function a(e) {
                oh(o, n, i, a, s, "next", e);
            }
            function s(e) {
                oh(o, n, i, a, s, "throw", e);
            }
            a(void 0);
        });
    };
}
function op(e, t, r) {
    return t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e;
}
let om = {
    lessThanXSeconds: {
        one: "less than a second",
        other: "less than {{count}} seconds"
    },
    xSeconds: {
        one: "1 second",
        other: "{{count}} seconds"
    },
    halfAMinute: "half a minute",
    lessThanXMinutes: {
        one: "less than a minute",
        other: "less than {{count}} minutes"
    },
    xMinutes: {
        one: "1 minute",
        other: "{{count}} minutes"
    },
    aboutXHours: {
        one: "about 1 hour",
        other: "about {{count}} hours"
    },
    xHours: {
        one: "1 hour",
        other: "{{count}} hours"
    },
    xDays: {
        one: "1 day",
        other: "{{count}} days"
    },
    aboutXWeeks: {
        one: "about 1 week",
        other: "about {{count}} weeks"
    },
    xWeeks: {
        one: "1 week",
        other: "{{count}} weeks"
    },
    aboutXMonths: {
        one: "about 1 month",
        other: "about {{count}} months"
    },
    xMonths: {
        one: "1 month",
        other: "{{count}} months"
    },
    aboutXYears: {
        one: "about 1 year",
        other: "about {{count}} years"
    },
    xYears: {
        one: "1 year",
        other: "{{count}} years"
    },
    overXYears: {
        one: "over 1 year",
        other: "over {{count}} years"
    },
    almostXYears: {
        one: "almost 1 year",
        other: "almost {{count}} years"
    }
};
function og(e) {
    return (t = {})=>{
        let r = t.width ? String(t.width) : e.defaultWidth;
        return e.formats[r] || e.formats[e.defaultWidth];
    };
}
let ov = {
    date: og({
        formats: {
            full: "EEEE, MMMM do, y",
            long: "MMMM do, y",
            medium: "MMM d, y",
            short: "MM/dd/yyyy"
        },
        defaultWidth: "full"
    }),
    time: og({
        formats: {
            full: "h:mm:ss a zzzz",
            long: "h:mm:ss a z",
            medium: "h:mm:ss a",
            short: "h:mm a"
        },
        defaultWidth: "full"
    }),
    dateTime: og({
        formats: {
            full: "{{date}} 'at' {{time}}",
            long: "{{date}} 'at' {{time}}",
            medium: "{{date}}, {{time}}",
            short: "{{date}}, {{time}}"
        },
        defaultWidth: "full"
    })
}, oy = {
    lastWeek: "'last' eeee 'at' p",
    yesterday: "'yesterday at' p",
    today: "'today at' p",
    tomorrow: "'tomorrow at' p",
    nextWeek: "eeee 'at' p",
    other: "P"
};
function ob(e) {
    return (t, r)=>{
        let n;
        if ("formatting" === (r?.context ? String(r.context) : "standalone") && e.formattingValues) {
            let t = e.defaultFormattingWidth || e.defaultWidth, i = r?.width ? String(r.width) : t;
            n = e.formattingValues[i] || e.formattingValues[t];
        } else {
            let t = e.defaultWidth, i = r?.width ? String(r.width) : e.defaultWidth;
            n = e.values[i] || e.values[t];
        }
        return n[e.argumentCallback ? e.argumentCallback(t) : t];
    };
}
function ow(e) {
    return (t, r = {})=>{
        let n, i = r.width, o = i && e.matchPatterns[i] || e.matchPatterns[e.defaultMatchWidth], a = t.match(o);
        if (!a) return null;
        let s = a[0], l = i && e.parsePatterns[i] || e.parsePatterns[e.defaultParseWidth], u = Array.isArray(l) ? function(e, t) {
            for(let r = 0; r < e.length; r++)if (t(e[r])) return r;
        }(l, (e)=>e.test(s)) : function(e, t) {
            for(let r in e)if (Object.prototype.hasOwnProperty.call(e, r) && t(e[r])) return r;
        }(l, (e)=>e.test(s));
        return n = e.valueCallback ? e.valueCallback(u) : u, {
            value: n = r.valueCallback ? r.valueCallback(n) : n,
            rest: t.slice(s.length)
        };
    };
}
let o_ = {
    code: "en-US",
    formatDistance: (e, t, r)=>{
        let n, i = om[e];
        if (n = "string" == typeof i ? i : 1 === t ? i.one : i.other.replace("{{count}}", t.toString()), r?.addSuffix) if (r.comparison && r.comparison > 0) return "in " + n;
        else return n + " ago";
        return n;
    },
    formatLong: ov,
    formatRelative: (e, t, r, n)=>oy[e],
    localize: {
        ordinalNumber: (e, t)=>{
            let r = Number(e), n = r % 100;
            if (n > 20 || n < 10) switch(n % 10){
                case 1:
                    return r + "st";
                case 2:
                    return r + "nd";
                case 3:
                    return r + "rd";
            }
            return r + "th";
        },
        era: ob({
            values: {
                narrow: [
                    "B",
                    "A"
                ],
                abbreviated: [
                    "BC",
                    "AD"
                ],
                wide: [
                    "Before Christ",
                    "Anno Domini"
                ]
            },
            defaultWidth: "wide"
        }),
        quarter: ob({
            values: {
                narrow: [
                    "1",
                    "2",
                    "3",
                    "4"
                ],
                abbreviated: [
                    "Q1",
                    "Q2",
                    "Q3",
                    "Q4"
                ],
                wide: [
                    "1st quarter",
                    "2nd quarter",
                    "3rd quarter",
                    "4th quarter"
                ]
            },
            defaultWidth: "wide",
            argumentCallback: (e)=>e - 1
        }),
        month: ob({
            values: {
                narrow: [
                    "J",
                    "F",
                    "M",
                    "A",
                    "M",
                    "J",
                    "J",
                    "A",
                    "S",
                    "O",
                    "N",
                    "D"
                ],
                abbreviated: [
                    "Jan",
                    "Feb",
                    "Mar",
                    "Apr",
                    "May",
                    "Jun",
                    "Jul",
                    "Aug",
                    "Sep",
                    "Oct",
                    "Nov",
                    "Dec"
                ],
                wide: [
                    "January",
                    "February",
                    "March",
                    "April",
                    "May",
                    "June",
                    "July",
                    "August",
                    "September",
                    "October",
                    "November",
                    "December"
                ]
            },
            defaultWidth: "wide"
        }),
        day: ob({
            values: {
                narrow: [
                    "S",
                    "M",
                    "T",
                    "W",
                    "T",
                    "F",
                    "S"
                ],
                short: [
                    "Su",
                    "Mo",
                    "Tu",
                    "We",
                    "Th",
                    "Fr",
                    "Sa"
                ],
                abbreviated: [
                    "Sun",
                    "Mon",
                    "Tue",
                    "Wed",
                    "Thu",
                    "Fri",
                    "Sat"
                ],
                wide: [
                    "Sunday",
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday"
                ]
            },
            defaultWidth: "wide"
        }),
        dayPeriod: ob({
            values: {
                narrow: {
                    am: "a",
                    pm: "p",
                    midnight: "mi",
                    noon: "n",
                    morning: "morning",
                    afternoon: "afternoon",
                    evening: "evening",
                    night: "night"
                },
                abbreviated: {
                    am: "AM",
                    pm: "PM",
                    midnight: "midnight",
                    noon: "noon",
                    morning: "morning",
                    afternoon: "afternoon",
                    evening: "evening",
                    night: "night"
                },
                wide: {
                    am: "a.m.",
                    pm: "p.m.",
                    midnight: "midnight",
                    noon: "noon",
                    morning: "morning",
                    afternoon: "afternoon",
                    evening: "evening",
                    night: "night"
                }
            },
            defaultWidth: "wide",
            formattingValues: {
                narrow: {
                    am: "a",
                    pm: "p",
                    midnight: "mi",
                    noon: "n",
                    morning: "in the morning",
                    afternoon: "in the afternoon",
                    evening: "in the evening",
                    night: "at night"
                },
                abbreviated: {
                    am: "AM",
                    pm: "PM",
                    midnight: "midnight",
                    noon: "noon",
                    morning: "in the morning",
                    afternoon: "in the afternoon",
                    evening: "in the evening",
                    night: "at night"
                },
                wide: {
                    am: "a.m.",
                    pm: "p.m.",
                    midnight: "midnight",
                    noon: "noon",
                    morning: "in the morning",
                    afternoon: "in the afternoon",
                    evening: "in the evening",
                    night: "at night"
                }
            },
            defaultFormattingWidth: "wide"
        })
    },
    match: {
        ordinalNumber: (d = {
            matchPattern: /^(\d+)(th|st|nd|rd)?/i,
            parsePattern: /\d+/i,
            valueCallback: (e)=>parseInt(e, 10)
        }, (e, t = {})=>{
            let r = e.match(d.matchPattern);
            if (!r) return null;
            let n = r[0], i = e.match(d.parsePattern);
            if (!i) return null;
            let o = d.valueCallback ? d.valueCallback(i[0]) : i[0];
            return {
                value: o = t.valueCallback ? t.valueCallback(o) : o,
                rest: e.slice(n.length)
            };
        }),
        era: ow({
            matchPatterns: {
                narrow: /^(b|a)/i,
                abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
                wide: /^(before christ|before common era|anno domini|common era)/i
            },
            defaultMatchWidth: "wide",
            parsePatterns: {
                any: [
                    /^b/i,
                    /^(a|c)/i
                ]
            },
            defaultParseWidth: "any"
        }),
        quarter: ow({
            matchPatterns: {
                narrow: /^[1234]/i,
                abbreviated: /^q[1234]/i,
                wide: /^[1234](th|st|nd|rd)? quarter/i
            },
            defaultMatchWidth: "wide",
            parsePatterns: {
                any: [
                    /1/i,
                    /2/i,
                    /3/i,
                    /4/i
                ]
            },
            defaultParseWidth: "any",
            valueCallback: (e)=>e + 1
        }),
        month: ow({
            matchPatterns: {
                narrow: /^[jfmasond]/i,
                abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
                wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
            },
            defaultMatchWidth: "wide",
            parsePatterns: {
                narrow: [
                    /^j/i,
                    /^f/i,
                    /^m/i,
                    /^a/i,
                    /^m/i,
                    /^j/i,
                    /^j/i,
                    /^a/i,
                    /^s/i,
                    /^o/i,
                    /^n/i,
                    /^d/i
                ],
                any: [
                    /^ja/i,
                    /^f/i,
                    /^mar/i,
                    /^ap/i,
                    /^may/i,
                    /^jun/i,
                    /^jul/i,
                    /^au/i,
                    /^s/i,
                    /^o/i,
                    /^n/i,
                    /^d/i
                ]
            },
            defaultParseWidth: "any"
        }),
        day: ow({
            matchPatterns: {
                narrow: /^[smtwf]/i,
                short: /^(su|mo|tu|we|th|fr|sa)/i,
                abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
                wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
            },
            defaultMatchWidth: "wide",
            parsePatterns: {
                narrow: [
                    /^s/i,
                    /^m/i,
                    /^t/i,
                    /^w/i,
                    /^t/i,
                    /^f/i,
                    /^s/i
                ],
                any: [
                    /^su/i,
                    /^m/i,
                    /^tu/i,
                    /^w/i,
                    /^th/i,
                    /^f/i,
                    /^sa/i
                ]
            },
            defaultParseWidth: "any"
        }),
        dayPeriod: ow({
            matchPatterns: {
                narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
                any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
            },
            defaultMatchWidth: "any",
            parsePatterns: {
                any: {
                    am: /^a/i,
                    pm: /^p/i,
                    midnight: /^mi/i,
                    noon: /^no/i,
                    morning: /morning/i,
                    afternoon: /afternoon/i,
                    evening: /evening/i,
                    night: /night/i
                }
            },
            defaultParseWidth: "any"
        })
    },
    options: {
        weekStartsOn: 0,
        firstWeekContainsDate: 1
    }
}, ox = {}, oO = Symbol.for("constructDateFrom");
function ok(e, t) {
    return "function" == typeof e ? e(t) : e && "object" == typeof e && oO in e ? e[oO](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
function oS(e, t) {
    return ok(t || e, e);
}
function oP(e) {
    let t = oS(e), r = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes(), t.getSeconds(), t.getMilliseconds()));
    return r.setUTCFullYear(t.getFullYear()), e - r;
}
function oI(e, t) {
    let r = oS(e, t?.in);
    return r.setHours(0, 0, 0, 0), r;
}
function oE(e, t) {
    let r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? ox.weekStartsOn ?? ox.locale?.options?.weekStartsOn ?? 0, n = oS(e, t?.in), i = n.getDay();
    return n.setDate(n.getDate() - (7 * (i < r) + i - r)), n.setHours(0, 0, 0, 0), n;
}
function oz(e, t) {
    return oE(e, {
        ...t,
        weekStartsOn: 1
    });
}
function oN(e, t) {
    let r = oS(e, t?.in), n = r.getFullYear(), i = ok(r, 0);
    i.setFullYear(n + 1, 0, 4), i.setHours(0, 0, 0, 0);
    let o = oz(i), a = ok(r, 0);
    a.setFullYear(n, 0, 4), a.setHours(0, 0, 0, 0);
    let s = oz(a);
    return r.getTime() >= o.getTime() ? n + 1 : r.getTime() >= s.getTime() ? n : n - 1;
}
function oj(e, t) {
    let r = oS(e, t?.in), n = r.getFullYear(), i = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? ox.firstWeekContainsDate ?? ox.locale?.options?.firstWeekContainsDate ?? 1, o = ok(t?.in || e, 0);
    o.setFullYear(n + 1, 0, i), o.setHours(0, 0, 0, 0);
    let a = oE(o, t), s = ok(t?.in || e, 0);
    s.setFullYear(n, 0, i), s.setHours(0, 0, 0, 0);
    let l = oE(s, t);
    return +r >= +a ? n + 1 : +r >= +l ? n : n - 1;
}
function o$(e, t) {
    let r = Math.abs(e).toString().padStart(t, "0");
    return (e < 0 ? "-" : "") + r;
}
let oT = {
    y (e, t) {
        let r = e.getFullYear(), n = r > 0 ? r : 1 - r;
        return o$("yy" === t ? n % 100 : n, t.length);
    },
    M (e, t) {
        let r = e.getMonth();
        return "M" === t ? String(r + 1) : o$(r + 1, 2);
    },
    d: (e, t)=>o$(e.getDate(), t.length),
    a (e, t) {
        let r = e.getHours() / 12 >= 1 ? "pm" : "am";
        switch(t){
            case "a":
            case "aa":
                return r.toUpperCase();
            case "aaa":
                return r;
            case "aaaaa":
                return r[0];
            default:
                return "am" === r ? "a.m." : "p.m.";
        }
    },
    h: (e, t)=>o$(e.getHours() % 12 || 12, t.length),
    H: (e, t)=>o$(e.getHours(), t.length),
    m: (e, t)=>o$(e.getMinutes(), t.length),
    s: (e, t)=>o$(e.getSeconds(), t.length),
    S (e, t) {
        let r = t.length;
        return o$(Math.trunc(e.getMilliseconds() * Math.pow(10, r - 3)), t.length);
    }
}, oA = {
    G: function(e, t, r) {
        let n = +(e.getFullYear() > 0);
        switch(t){
            case "G":
            case "GG":
            case "GGG":
                return r.era(n, {
                    width: "abbreviated"
                });
            case "GGGGG":
                return r.era(n, {
                    width: "narrow"
                });
            default:
                return r.era(n, {
                    width: "wide"
                });
        }
    },
    y: function(e, t, r) {
        if ("yo" === t) {
            let t = e.getFullYear();
            return r.ordinalNumber(t > 0 ? t : 1 - t, {
                unit: "year"
            });
        }
        return oT.y(e, t);
    },
    Y: function(e, t, r, n) {
        let i = oj(e, n), o = i > 0 ? i : 1 - i;
        return "YY" === t ? o$(o % 100, 2) : "Yo" === t ? r.ordinalNumber(o, {
            unit: "year"
        }) : o$(o, t.length);
    },
    R: function(e, t) {
        return o$(oN(e), t.length);
    },
    u: function(e, t) {
        return o$(e.getFullYear(), t.length);
    },
    Q: function(e, t, r) {
        let n = Math.ceil((e.getMonth() + 1) / 3);
        switch(t){
            case "Q":
                return String(n);
            case "QQ":
                return o$(n, 2);
            case "Qo":
                return r.ordinalNumber(n, {
                    unit: "quarter"
                });
            case "QQQ":
                return r.quarter(n, {
                    width: "abbreviated",
                    context: "formatting"
                });
            case "QQQQQ":
                return r.quarter(n, {
                    width: "narrow",
                    context: "formatting"
                });
            default:
                return r.quarter(n, {
                    width: "wide",
                    context: "formatting"
                });
        }
    },
    q: function(e, t, r) {
        let n = Math.ceil((e.getMonth() + 1) / 3);
        switch(t){
            case "q":
                return String(n);
            case "qq":
                return o$(n, 2);
            case "qo":
                return r.ordinalNumber(n, {
                    unit: "quarter"
                });
            case "qqq":
                return r.quarter(n, {
                    width: "abbreviated",
                    context: "standalone"
                });
            case "qqqqq":
                return r.quarter(n, {
                    width: "narrow",
                    context: "standalone"
                });
            default:
                return r.quarter(n, {
                    width: "wide",
                    context: "standalone"
                });
        }
    },
    M: function(e, t, r) {
        let n = e.getMonth();
        switch(t){
            case "M":
            case "MM":
                return oT.M(e, t);
            case "Mo":
                return r.ordinalNumber(n + 1, {
                    unit: "month"
                });
            case "MMM":
                return r.month(n, {
                    width: "abbreviated",
                    context: "formatting"
                });
            case "MMMMM":
                return r.month(n, {
                    width: "narrow",
                    context: "formatting"
                });
            default:
                return r.month(n, {
                    width: "wide",
                    context: "formatting"
                });
        }
    },
    L: function(e, t, r) {
        let n = e.getMonth();
        switch(t){
            case "L":
                return String(n + 1);
            case "LL":
                return o$(n + 1, 2);
            case "Lo":
                return r.ordinalNumber(n + 1, {
                    unit: "month"
                });
            case "LLL":
                return r.month(n, {
                    width: "abbreviated",
                    context: "standalone"
                });
            case "LLLLL":
                return r.month(n, {
                    width: "narrow",
                    context: "standalone"
                });
            default:
                return r.month(n, {
                    width: "wide",
                    context: "standalone"
                });
        }
    },
    w: function(e, t, r, n) {
        let i, o, a, s, l = Math.round((oE(i = oS(e, n?.in), n) - (o = n?.firstWeekContainsDate ?? n?.locale?.options?.firstWeekContainsDate ?? ox.firstWeekContainsDate ?? ox.locale?.options?.firstWeekContainsDate ?? 1, a = oj(i, n), (s = ok(n?.in || i, 0)).setFullYear(a, 0, o), s.setHours(0, 0, 0, 0), oE(s, n))) / 604800000) + 1;
        return "wo" === t ? r.ordinalNumber(l, {
            unit: "week"
        }) : o$(l, t.length);
    },
    I: function(e, t, r) {
        let n, i, o, a = Math.round((oz(n = oS(e, void 0)) - (i = oN(n, void 0), (o = ok(n, 0)).setFullYear(i, 0, 4), o.setHours(0, 0, 0, 0), oz(o))) / 604800000) + 1;
        return "Io" === t ? r.ordinalNumber(a, {
            unit: "week"
        }) : o$(a, t.length);
    },
    d: function(e, t, r) {
        return "do" === t ? r.ordinalNumber(e.getDate(), {
            unit: "date"
        }) : oT.d(e, t);
    },
    D: function(e, t, r) {
        let n, i, o = function(e, t, r) {
            let [n, i] = function(e, ...t) {
                let r = ok.bind(null, e || t.find((e)=>"object" == typeof e));
                return t.map(r);
            }(void 0, e, t), o = oI(n), a = oI(i);
            return Math.round((o - oP(o) - (a - oP(a))) / 86400000);
        }(n = oS(e, void 0), ((i = oS(n, void 0)).setFullYear(i.getFullYear(), 0, 1), i.setHours(0, 0, 0, 0), i)) + 1;
        return "Do" === t ? r.ordinalNumber(o, {
            unit: "dayOfYear"
        }) : o$(o, t.length);
    },
    E: function(e, t, r) {
        let n = e.getDay();
        switch(t){
            case "E":
            case "EE":
            case "EEE":
                return r.day(n, {
                    width: "abbreviated",
                    context: "formatting"
                });
            case "EEEEE":
                return r.day(n, {
                    width: "narrow",
                    context: "formatting"
                });
            case "EEEEEE":
                return r.day(n, {
                    width: "short",
                    context: "formatting"
                });
            default:
                return r.day(n, {
                    width: "wide",
                    context: "formatting"
                });
        }
    },
    e: function(e, t, r, n) {
        let i = e.getDay(), o = (i - n.weekStartsOn + 8) % 7 || 7;
        switch(t){
            case "e":
                return String(o);
            case "ee":
                return o$(o, 2);
            case "eo":
                return r.ordinalNumber(o, {
                    unit: "day"
                });
            case "eee":
                return r.day(i, {
                    width: "abbreviated",
                    context: "formatting"
                });
            case "eeeee":
                return r.day(i, {
                    width: "narrow",
                    context: "formatting"
                });
            case "eeeeee":
                return r.day(i, {
                    width: "short",
                    context: "formatting"
                });
            default:
                return r.day(i, {
                    width: "wide",
                    context: "formatting"
                });
        }
    },
    c: function(e, t, r, n) {
        let i = e.getDay(), o = (i - n.weekStartsOn + 8) % 7 || 7;
        switch(t){
            case "c":
                return String(o);
            case "cc":
                return o$(o, t.length);
            case "co":
                return r.ordinalNumber(o, {
                    unit: "day"
                });
            case "ccc":
                return r.day(i, {
                    width: "abbreviated",
                    context: "standalone"
                });
            case "ccccc":
                return r.day(i, {
                    width: "narrow",
                    context: "standalone"
                });
            case "cccccc":
                return r.day(i, {
                    width: "short",
                    context: "standalone"
                });
            default:
                return r.day(i, {
                    width: "wide",
                    context: "standalone"
                });
        }
    },
    i: function(e, t, r) {
        let n = e.getDay(), i = 0 === n ? 7 : n;
        switch(t){
            case "i":
                return String(i);
            case "ii":
                return o$(i, t.length);
            case "io":
                return r.ordinalNumber(i, {
                    unit: "day"
                });
            case "iii":
                return r.day(n, {
                    width: "abbreviated",
                    context: "formatting"
                });
            case "iiiii":
                return r.day(n, {
                    width: "narrow",
                    context: "formatting"
                });
            case "iiiiii":
                return r.day(n, {
                    width: "short",
                    context: "formatting"
                });
            default:
                return r.day(n, {
                    width: "wide",
                    context: "formatting"
                });
        }
    },
    a: function(e, t, r) {
        let n = e.getHours() / 12 >= 1 ? "pm" : "am";
        switch(t){
            case "a":
            case "aa":
                return r.dayPeriod(n, {
                    width: "abbreviated",
                    context: "formatting"
                });
            case "aaa":
                return r.dayPeriod(n, {
                    width: "abbreviated",
                    context: "formatting"
                }).toLowerCase();
            case "aaaaa":
                return r.dayPeriod(n, {
                    width: "narrow",
                    context: "formatting"
                });
            default:
                return r.dayPeriod(n, {
                    width: "wide",
                    context: "formatting"
                });
        }
    },
    b: function(e, t, r) {
        let n, i = e.getHours();
        switch(n = 12 === i ? "noon" : 0 === i ? "midnight" : i / 12 >= 1 ? "pm" : "am", t){
            case "b":
            case "bb":
                return r.dayPeriod(n, {
                    width: "abbreviated",
                    context: "formatting"
                });
            case "bbb":
                return r.dayPeriod(n, {
                    width: "abbreviated",
                    context: "formatting"
                }).toLowerCase();
            case "bbbbb":
                return r.dayPeriod(n, {
                    width: "narrow",
                    context: "formatting"
                });
            default:
                return r.dayPeriod(n, {
                    width: "wide",
                    context: "formatting"
                });
        }
    },
    B: function(e, t, r) {
        let n, i = e.getHours();
        switch(n = i >= 17 ? "evening" : i >= 12 ? "afternoon" : i >= 4 ? "morning" : "night", t){
            case "B":
            case "BB":
            case "BBB":
                return r.dayPeriod(n, {
                    width: "abbreviated",
                    context: "formatting"
                });
            case "BBBBB":
                return r.dayPeriod(n, {
                    width: "narrow",
                    context: "formatting"
                });
            default:
                return r.dayPeriod(n, {
                    width: "wide",
                    context: "formatting"
                });
        }
    },
    h: function(e, t, r) {
        if ("ho" === t) {
            let t = e.getHours() % 12;
            return 0 === t && (t = 12), r.ordinalNumber(t, {
                unit: "hour"
            });
        }
        return oT.h(e, t);
    },
    H: function(e, t, r) {
        return "Ho" === t ? r.ordinalNumber(e.getHours(), {
            unit: "hour"
        }) : oT.H(e, t);
    },
    K: function(e, t, r) {
        let n = e.getHours() % 12;
        return "Ko" === t ? r.ordinalNumber(n, {
            unit: "hour"
        }) : o$(n, t.length);
    },
    k: function(e, t, r) {
        let n = e.getHours();
        return (0 === n && (n = 24), "ko" === t) ? r.ordinalNumber(n, {
            unit: "hour"
        }) : o$(n, t.length);
    },
    m: function(e, t, r) {
        return "mo" === t ? r.ordinalNumber(e.getMinutes(), {
            unit: "minute"
        }) : oT.m(e, t);
    },
    s: function(e, t, r) {
        return "so" === t ? r.ordinalNumber(e.getSeconds(), {
            unit: "second"
        }) : oT.s(e, t);
    },
    S: function(e, t) {
        return oT.S(e, t);
    },
    X: function(e, t, r) {
        let n = e.getTimezoneOffset();
        if (0 === n) return "Z";
        switch(t){
            case "X":
                return oC(n);
            case "XXXX":
            case "XX":
                return oM(n);
            default:
                return oM(n, ":");
        }
    },
    x: function(e, t, r) {
        let n = e.getTimezoneOffset();
        switch(t){
            case "x":
                return oC(n);
            case "xxxx":
            case "xx":
                return oM(n);
            default:
                return oM(n, ":");
        }
    },
    O: function(e, t, r) {
        let n = e.getTimezoneOffset();
        switch(t){
            case "O":
            case "OO":
            case "OOO":
                return "GMT" + oD(n, ":");
            default:
                return "GMT" + oM(n, ":");
        }
    },
    z: function(e, t, r) {
        let n = e.getTimezoneOffset();
        switch(t){
            case "z":
            case "zz":
            case "zzz":
                return "GMT" + oD(n, ":");
            default:
                return "GMT" + oM(n, ":");
        }
    },
    t: function(e, t, r) {
        return o$(Math.trunc(e / 1000), t.length);
    },
    T: function(e, t, r) {
        return o$(+e, t.length);
    }
};
function oD(e, t = "") {
    let r = e > 0 ? "-" : "+", n = Math.abs(e), i = Math.trunc(n / 60), o = n % 60;
    return 0 === o ? r + String(i) : r + String(i) + t + o$(o, 2);
}
function oC(e, t) {
    return e % 60 == 0 ? (e > 0 ? "-" : "+") + o$(Math.abs(e) / 60, 2) : oM(e, t);
}
function oM(e, t = "") {
    let r = Math.abs(e);
    return (e > 0 ? "-" : "+") + o$(Math.trunc(r / 60), 2) + t + o$(r % 60, 2);
}
let oB = (e, t)=>{
    switch(e){
        case "P":
            return t.date({
                width: "short"
            });
        case "PP":
            return t.date({
                width: "medium"
            });
        case "PPP":
            return t.date({
                width: "long"
            });
        default:
            return t.date({
                width: "full"
            });
    }
}, oF = (e, t)=>{
    switch(e){
        case "p":
            return t.time({
                width: "short"
            });
        case "pp":
            return t.time({
                width: "medium"
            });
        case "ppp":
            return t.time({
                width: "long"
            });
        default:
            return t.time({
                width: "full"
            });
    }
}, oL = {
    p: oF,
    P: (e, t)=>{
        let r, n = e.match(/(P+)(p+)?/) || [], i = n[1], o = n[2];
        if (!o) return oB(e, t);
        switch(i){
            case "P":
                r = t.dateTime({
                    width: "short"
                });
                break;
            case "PP":
                r = t.dateTime({
                    width: "medium"
                });
                break;
            case "PPP":
                r = t.dateTime({
                    width: "long"
                });
                break;
            default:
                r = t.dateTime({
                    width: "full"
                });
        }
        return r.replace("{{date}}", oB(i, t)).replace("{{time}}", oF(o, t));
    }
}, oZ = /^D+$/, oR = /^Y+$/, oU = [
    "D",
    "DD",
    "YY",
    "YYYY"
], oq = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, oV = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, oH = /^'([^]*?)'?$/, oW = /''/g, oK = /[a-zA-Z]/, oG = r9({
    dramaId: rz(),
    videoId: rz().optional()
}), oY = r9({
    data: r9({
        contents: r8(r4().transform((e)=>{
            var t, r;
            return null != (r = null == (t = r9({
                type: nu("media"),
                data: r8(r4().transform((e)=>{
                    var t;
                    return null != (t = r9({
                        source: nu("imgo"),
                        title: rz().transform((e)=>e.replace(/<[^>]*>?/g, "").trim()),
                        url: rz(),
                        desc: r8(rz())
                    }).transform((e)=>{
                        var t, r;
                        let [, , n, i] = e.url.split("/"), o = i.split(".").shift();
                        return t = function(e) {
                            for(var t = 1; t < arguments.length; t++){
                                var r = null != arguments[t] ? arguments[t] : {}, n = Object.keys(r);
                                "function" == typeof Object.getOwnPropertySymbols && (n = n.concat(Object.getOwnPropertySymbols(r).filter(function(e) {
                                    return Object.getOwnPropertyDescriptor(r, e).enumerable;
                                }))), n.forEach(function(t) {
                                    var n;
                                    n = r[t], t in e ? Object.defineProperty(e, t, {
                                        value: n,
                                        enumerable: !0,
                                        configurable: !0,
                                        writable: !0
                                    }) : e[t] = n;
                                });
                            }
                            return e;
                        }({}, e), r = r = {
                            dramaId: n,
                            videoId: o,
                            get mediaType () {
                                var a, s;
                                return "电影" === (null == (s = e.desc) || null == (a = s[0].split("/")) ? void 0 : a[0].replace("类型:", "").trim()) ? nq.Movie : nq.TV;
                            }
                        }, Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : (function(e, t) {
                            var r = Object.keys(e);
                            if (Object.getOwnPropertySymbols) {
                                var n = Object.getOwnPropertySymbols(e);
                                r.push.apply(r, n);
                            }
                            return r;
                        })(Object(r)).forEach(function(e) {
                            Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e));
                        }), t;
                    }).safeParse(e).data) ? t : null;
                })).transform((e)=>iy(e))
            }).safeParse(e).data) ? void 0 : t.data) ? r : null;
        })).transform((e)=>iy(e))
    })
}).transform((e)=>iy(e.data.contents.flat())), oJ = r9({
    data: r9({
        tab_m: r8(r9({
            m: rz()
        })).catch([]),
        list: r8(r4().transform((e)=>{
            var t;
            return null != (t = r9({
                isIntact: rz(),
                isnew: rz(),
                video_id: rz(),
                t1: rz(),
                t2: rz(),
                t3: rz(),
                time: rz().transform((e)=>(function(e, t = function(e) {
                        return e;
                    }, r) {
                        var n;
                        let i, o;
                        if (!e) return r;
                        null != e && 'function' != typeof e && Number.isSafeInteger(n = e.length) && n >= 0 ? (i = (function(e, t, r = 1) {
                            if (null == t && (t = e, e = 0), !Number.isInteger(r) || 0 === r) throw Error("The step value must be a non-zero integer.");
                            let n = Math.max(Math.ceil((t - e) / r), 0), i = Array(n);
                            for(let t = 0; t < n; t++)i[t] = e + t * r;
                            return i;
                        })(0, e.length).reverse(), null == r && e.length > 0 ? (r = e[e.length - 1], o = 1) : o = 0) : (i = Object.keys(e).reverse(), null == r ? (r = e[i[0]], o = 1) : o = 0);
                        for(let n = o; n < i.length; n++){
                            let o = i[n];
                            r = t(r, e[o], o, e);
                        }
                        return r;
                    })(e.split(":"), (e, t, r)=>0 === r ? e + parseInt(t, 10) : 1 === r ? e + 60 * parseInt(t, 10) : e + 3600 * parseInt(t, 10), 0))
            }).safeParse(e).data) ? t : null;
        })).transform((e)=>iy(e))
    })
}), oX = r9({
    status: nu(0),
    data: r9({
        cdn_list: rz().transform((e)=>e.split(",")).catch([
            "bullet-ali.hitv.com"
        ]),
        cdn_version: rz()
    })
}).transform((e)=>e.data), oQ = r9({
    r: rJ().min(0).max(255),
    g: rJ().min(0).max(255),
    b: rJ().min(0).max(255)
}).transform((e)=>256 * e.r * 256 + 256 * e.g + e.b).catch(-1), o0 = r9({
    data: r9({
        items: r8(r4().transform((e)=>{
            var t;
            return null != (t = r9({
                ids: rz(),
                content: rz(),
                v2_up_count: r4().optional(),
                time: rJ().transform((e)=>e / 1000),
                v2_color: r9({
                    color_left: oQ,
                    color_right: oQ
                }).optional().transform((e)=>e && (-1 !== e.color_left || -1 !== e.color_right) ? -1 === e.color_left ? e.color_right : -1 === e.color_right ? e.color_left : (e.color_left + e.color_right) / 2 : nH),
                v2_position: rQ().optional().transform((e)=>{
                    switch(e){
                        case 1:
                            return n3.TOP;
                        case 2:
                            return n3.BOTTOM;
                        default:
                            return n3.SCROLL;
                    }
                })
            }).safeParse(e).data) ? t : null;
        }).transform((e)=>{
            var t;
            return e && null != (t = n4.safeParse({
                id: e.ids,
                timestamp: e.time,
                mode: e.v2_position,
                color: e.v2_color,
                content: e.content,
                likeCount: e.v2_up_count
            }).data) ? t : null;
        })).transform((e)=>iy(e))
    })
}).transform((e)=>e.data.items);
function o1(e, t, r, n, i, o, a) {
    try {
        var s = e[o](a), l = s.value;
    } catch (e) {
        r(e);
        return;
    }
    s.done ? t(l) : Promise.resolve(l).then(n, i);
}
function o2(e) {
    return function() {
        var t = this, r = arguments;
        return new Promise(function(n, i) {
            var o = e.apply(t, r);
            function a(e) {
                o1(o, n, i, a, s, "next", e);
            }
            function s(e) {
                o1(o, n, i, a, s, "throw", e);
            }
            a(void 0);
        });
    };
}
function o3(e, t, r) {
    return t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e;
}
var o4 = v(939), o6 = v(129), o5 = v(60), o8 = v(760), o7 = v(186);
let o9 = r9({
    dramaId: nr([
        rJ(),
        rz().trim().min(1)
    ]).pipe(nL()),
    episodeId: (h = (e)=>"" === e || null == e ? void 0 : e, f = nr([
        rJ(),
        rz().trim().min(1)
    ]).pipe(nL()).optional(), n_(nd(h), f))
}), ae = rz().transform((e)=>{
    let t = nG.parse(e);
    return nY(o6.decrypt({
        ciphertext: t
    }, o5.parse("3b744389882a4067"), {
        mode: o8,
        padding: o7
    }).toString(o5), r9({
        data: r4()
    }));
}), at = r9({
    searchDramaList: r8(r4().transform((e)=>{
        var t, r, n;
        return null != (t = r9({
            id: rz(),
            title: rz(),
            subtitle: rz().optional(),
            classify: (r = (e)=>{
                var t;
                return null != (t = ({
                    电影: nq.Movie,
                    电视剧: nq.TV
                })[e]) ? t : null;
            }, n = ns(nq).nullish().catch(null), n_(nd(r), n)),
            name: rz().optional(),
            year: nL().optional()
        }).safeParse(e).data) ? t : null;
    })).transform((e)=>iy(e))
}), ar = nX(), an = r9({
    dramaInfo: r9({
        dramaId: nL(),
        title: rz(),
        enName: rz().optional(),
        seasonNo: nL().optional()
    }).optional(),
    episodeList: r8(r4().transform((e)=>{
        var t;
        return null != (t = r9({
            id: nL(),
            episodeNo: nL(),
            text: rz().optional(),
            title: rz().refine((e)=>!ar.test(e)).optional()
        }).safeParse(e).data) ? t : null;
    })).transform((e)=>iy(e))
}), ai = r9({
    d: rz(),
    p: rz().transform((e)=>{
        let t = e.split(","), r = nL().catch(0.0).parse(t[0]), n = nL().int().catch(1).parse(t[1]), i = nL().int().catch(nH).parse(t[3]), o = t[6] || "", a = t[7] || `${r.toFixed(3)}:${o}`;
        return {
            timestamp: r,
            mode: n,
            color: i,
            userId: o,
            contentId: a
        };
    })
}).transform((e)=>{
    var t;
    return null != (t = n4.safeParse({
        id: e.p.contentId,
        timestamp: e.p.timestamp,
        mode: e.p.mode,
        color: e.p.color,
        content: e.d
    }).data) ? t : null;
});
function ao(e) {
    function t(e) {
        if (Object(e) !== e) return Promise.reject(TypeError(e + " is not an object."));
        var t = e.done;
        return Promise.resolve(e.value).then(function(e) {
            return {
                value: e,
                done: t
            };
        });
    }
    return (ao = function(e) {
        this.s = e, this.n = e.next;
    }).prototype = {
        s: null,
        n: null,
        next: function() {
            return t(this.n.apply(this.s, arguments));
        },
        return: function(e) {
            var r = this.s.return;
            return void 0 === r ? Promise.resolve({
                value: e,
                done: !0
            }) : t(r.apply(this.s, arguments));
        },
        throw: function(e) {
            var r = this.s.return;
            return void 0 === r ? Promise.reject(e) : t(r.apply(this.s, arguments));
        }
    }, new ao(e);
}
function aa(e, t, r, n, i, o, a) {
    try {
        var s = e[o](a), l = s.value;
    } catch (e) {
        r(e);
        return;
    }
    s.done ? t(l) : Promise.resolve(l).then(n, i);
}
function as(e) {
    return function() {
        var t = this, r = arguments;
        return new Promise(function(n, i) {
            var o = e.apply(t, r);
            function a(e) {
                aa(o, n, i, a, s, "next", e);
            }
            function s(e) {
                aa(o, n, i, a, s, "throw", e);
            }
            a(void 0);
        });
    };
}
function al(e, t, r) {
    return t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e;
}
let au = "web_pc", ac = "1.0.0", ad = r9({
    cid: rz(),
    vid: rz().optional()
}), ah = r9({
    vid: rz().refine((e)=>!!e),
    is_trailer: rz().refine((e)=>"1" !== e),
    title: rz(),
    union_title: rz().optional()
}), af = r9({
    data: r9({
        module_list_datas: r8(r9({
            module_datas: r8(r9({
                item_data_lists: r9({
                    item_datas: r8(r9({
                        item_params: r4().transform((e)=>{
                            var t;
                            return null != (t = ah.safeParse(e).data) ? t : null;
                        })
                    }).transform((e)=>{
                        var t;
                        return null != (t = e.item_params) ? t : null;
                    })).transform((e)=>iy(e))
                })
            }))
        }))
    })
}).transform((e)=>{
    var t, r, n, i, o, a;
    return null != (a = null == (o = e.data.module_list_datas) || null == (i = o[0]) || null == (n = i.module_datas) || null == (r = n[0]) || null == (t = r.item_data_lists) ? void 0 : t.item_datas) ? a : [];
}), ap = r9({
    segment_index: no(rz(), r9({
        segment_name: rz()
    }))
}), am = r9({
    id: rz(),
    content: rz(),
    up_count: r4().optional(),
    time_offset: nL().transform((e)=>e / 1000),
    content_style: rz().nullish().transform((e)=>nY(null != e ? e : "{}", r9({
            color: rz().optional().default(nV),
            position: rJ().optional().default(1),
            gradient_colors: r8(rz()).optional()
        }).transform((e)=>{
            var t;
            let r = n3.SCROLL;
            2 === e.position ? r = n3.TOP : 3 === e.position && (r = n3.BOTTOM);
            let n = e.color ? parseInt(e.color, 16) : nH;
            return n === nH && (null == (t = e.gradient_colors) ? void 0 : t.length) && (n = e.gradient_colors.reduce((e, t)=>e + parseInt(t, 16), 0) / e.gradient_colors.length), {
                mode: r,
                color: n
            };
        })))
}).transform((e)=>{
    var t, r, n;
    return null != (n = n4.safeParse({
        id: e.id,
        timestamp: e.time_offset,
        mode: null == (t = e.content_style) ? void 0 : t.mode,
        color: null == (r = e.content_style) ? void 0 : r.color,
        content: e.content,
        likeCount: e.up_count
    }).data) ? n : null;
}), ag = r9({
    barrage_list: r8(r4().transform((e)=>{
        var t;
        return null != (t = am.safeParse(e).data) ? t : null;
    })).transform((e)=>e.filter((e)=>null !== e))
});
function av(e, t, r, n, i, o, a) {
    try {
        var s = e[o](a), l = s.value;
    } catch (e) {
        r(e);
        return;
    }
    s.done ? t(l) : Promise.resolve(l).then(n, i);
}
function ay(e) {
    return function() {
        var t = this, r = arguments;
        return new Promise(function(n, i) {
            var o = e.apply(t, r);
            function a(e) {
                av(o, n, i, a, s, "next", e);
            }
            function s(e) {
                av(o, n, i, a, s, "throw", e);
            }
            a(void 0);
        });
    };
}
function ab(e, t, r) {
    return t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e;
}
let { qs: aw } = nz, a_ = r9({
    showId: rz().optional(),
    vid: rz().optional()
}), ax = r9({
    id: rz(),
    show_id: rz().optional(),
    title: rz(),
    seq: nL().optional(),
    stage: rz().optional(),
    published: rz().optional(),
    duration: rz(),
    category: rz(),
    link: rz()
}).transform((e)=>{
    var t, r;
    return t = function(e) {
        for(var t = 1; t < arguments.length; t++){
            var r = null != arguments[t] ? arguments[t] : {}, n = Object.keys(r);
            "function" == typeof Object.getOwnPropertySymbols && (n = n.concat(Object.getOwnPropertySymbols(r).filter(function(e) {
                return Object.getOwnPropertyDescriptor(r, e).enumerable;
            }))), n.forEach(function(t) {
                var n;
                n = r[t], t in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n;
            });
        }
        return e;
    }({}, e), r = r = {
        get totalMat () {
            try {
                let t = parseFloat(e.duration);
                return Math.floor(t / 60) + 1;
            } catch (e) {
                return 0;
            }
        }
    }, Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : (function(e, t) {
        var r = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var n = Object.getOwnPropertySymbols(e);
            r.push.apply(r, n);
        }
        return r;
    })(Object(r)).forEach(function(e) {
        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e));
    }), t;
}), aO = r9({
    total: rJ().or(rz().transform((e)=>parseInt(e, 10))),
    videos: r8(r4().transform((e)=>ax.safeParse(e).data)).transform((e)=>e.filter((e)=>void 0 !== e))
}), ak = r9({
    id: rJ(),
    content: rz(),
    extFields: r9({
        voteUp: r4().optional()
    }).nullish().catch(void 0),
    playat: rJ().transform((e)=>e / 1000),
    propertis: rz().nullish().transform((e)=>nY(null != e ? e : "{}", r9({
            color: rJ().optional().default(nH),
            pos: rJ().optional().transform((e)=>{
                let t = n3.SCROLL;
                return 1 === e ? t = n3.TOP : 2 === e && (t = n3.BOTTOM), t;
            })
        })))
}).transform((e)=>{
    var t, r, n;
    return null != (n = n4.safeParse({
        id: e.id.toString(),
        timestamp: e.playat,
        mode: null == (t = e.propertis) ? void 0 : t.pos,
        color: null == (r = e.propertis) ? void 0 : r.color,
        content: e.content,
        likeCount: null == e.extFields ? void 0 : e.extFields.voteUp
    }).data) ? n : null;
}), aS = r9({
    data: r9({
        result: r8(ak)
    })
});
function aP(e, t, r, n, i, o, a) {
    try {
        var s = e[o](a), l = s.value;
    } catch (e) {
        r(e);
        return;
    }
    s.done ? t(l) : Promise.resolve(l).then(n, i);
}
function aI(e) {
    return function() {
        var t = this, r = arguments;
        return new Promise(function(n, i) {
            var o = e.apply(t, r);
            function a(e) {
                aP(o, n, i, a, s, "next", e);
            }
            function s(e) {
                aP(o, n, i, a, s, "throw", e);
            }
            a(void 0);
        });
    };
}
function aE(e, t, r) {
    return t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e;
}
let az = class extends n6 {
    parseProviderUrl(e) {
        return ay(function*() {
            var t, r;
            if ("v.qq.com" !== e.hostname) return null;
            let n = e.pathname.match(/^\/x\/cover\/([^/]+)\/([^/.]+)\.html$/);
            if (n) return {
                cid: n[1],
                vid: n[2]
            };
            let i = e.pathname.match(/^\/x\/cover\/([^/.]+)\.html$/);
            if (i) return {
                cid: i[1]
            };
            let o = null != (t = e.searchParams.get("cid")) ? t : void 0, a = null != (r = e.searchParams.get("vid")) ? r : void 0;
            return o ? {
                cid: o,
                vid: a || void 0
            } : null;
        })();
    }
    getEpisodes(e, t, r) {
        return ay(function*() {
            var n, i, o;
            let a = this.parseIdString(e);
            if (!a) return [];
            let s = io(null != (i = null == r ? void 0 : r.episodeName) ? i : "");
            return a.vid ? [
                {
                    provider: this.providerName,
                    episodeId: this.generateIdString(a),
                    episodeTitle: (null == r || null == (n = r.episodeName) ? void 0 : n.trim()) || a.vid,
                    episodeNumber: null != (o = null != t ? t : s.episodeNumber) ? o : 1,
                    episodePart: s.part,
                    episodeEdition: s.edition,
                    airDate: null == r ? void 0 : r.airDate
                }
            ] : iu(null === s.episodeNumber ? yield this.internalGetEpisodes(a.cid, t, r) : yield this.getCuratedEpisodes(a.cid), t, r);
        }).call(this);
    }
    getSegments(e) {
        return ay(function*() {
            let t = this.parseIdString(e);
            if (!t) return [];
            let r = {};
            try {
                var n;
                let e = yield this.fetch.get(`https://dm.video.qq.com/barrage/base/${t.vid}`, {
                    schema: ap,
                    cache: {
                        cacheKey: `tencent:segment:${t.vid}`,
                        ttl: 7200000
                    }
                });
                if (!e.data) return [];
                if (!(null == (n = e.data) ? void 0 : n.segment_index)) return this.logger.info("vid：", t.vid, "没有找到弹幕分段索引。"), [];
                r = e.data.segment_index;
            } catch (e) {
                return this.logger.error("获取弹幕索引失败，vid：", t.vid, "错误：", e), [];
            }
            let i = Object.keys(r).sort((e, t)=>parseInt(e, 10) - parseInt(t, 10));
            return this.logger.debug("为 vid：", t.vid, "找到", i.length, "个弹幕分段"), i.map((e)=>{
                var t;
                return {
                    provider: this.providerName,
                    startTime: parseInt(e, 10) / 1000.0,
                    segmentId: null == (t = r[e]) ? void 0 : t.segment_name
                };
            });
        }).call(this);
    }
    getComments(e, t) {
        return ay(function*() {
            var r, n;
            let i = this.parseIdString(e);
            if (!(null == i ? void 0 : i.vid)) return [];
            let o = null != (n = null == (r = (yield this.fetch.get(`https://dm.video.qq.com/barrage/segment/${i.vid}/${t}`, {
                schema: ag
            })).data) ? void 0 : r.barrage_list) ? n : [];
            return this.logger.info("找到", o.length, "条弹幕"), o;
        }).call(this);
    }
    requestEpisodes(e, t, r, n = !1, i) {
        return ay(function*() {
            this.fetch.setHeaders({
                Referer: `https://v.qq.com/x/cover/${e}.html`
            });
            let o = yield this.fetch.post("https://pbaccess.video.qq.com/trpc.universal_backend_service.page_server_rpc.PageServer/GetPageData", {
                page_params: function(e) {
                    for(var t = 1; t < arguments.length; t++){
                        var r = null != arguments[t] ? arguments[t] : {}, n = Object.keys(r);
                        "function" == typeof Object.getOwnPropertySymbols && (n = n.concat(Object.getOwnPropertySymbols(r).filter(function(e) {
                            return Object.getOwnPropertyDescriptor(r, e).enumerable;
                        }))), n.forEach(function(t) {
                            ab(e, t, r[t]);
                        });
                    }
                    return e;
                }({
                    page_id: "vsite_episode_list",
                    page_type: "detail_operation",
                    cid: e,
                    id_type: "1",
                    req_from: "web_vsite"
                }, t),
                has_cache: 1
            }, {
                params: {
                    video_appid: "3000010",
                    vplatform: "2"
                },
                headers: {
                    "Content-Type": "application/json"
                },
                schema: af,
                cache: r
            });
            if (!o.data) return [];
            let a = o.data.filter((e)=>!this.episodeBlacklistPattern.test(e.title) && (!e.union_title || !this.episodeBlacklistPattern.test(e.union_title))).map((e)=>e.union_title && e.union_title !== e.title ? e.union_title : e.title), s = n || ic(a, i);
            return (s ? o.data : o.data.filter((e)=>!this.episodeBlacklistPattern.test(e.title) && (!e.union_title || !this.episodeBlacklistPattern.test(e.union_title)))).map((t)=>{
                var r, n;
                let i = t.union_title && t.union_title !== t.title ? t.union_title : t.title, o = s ? io(i) : {
                    episodeNumber: null,
                    part: "whole",
                    edition: "main"
                };
                return {
                    provider: this.providerName,
                    episodeId: this.generateIdString({
                        cid: e,
                        vid: t.vid
                    }),
                    episodeTitle: i,
                    episodeNumber: null != (n = o.episodeNumber) ? n : s ? 0 : null != (r = this.getEpisodeIndexFromTitle(i)) ? r : 0,
                    episodePart: o.part,
                    episodeEdition: o.edition
                };
            });
        }).call(this);
    }
    getCuratedEpisodes(e) {
        return ay(function*() {
            return this.requestEpisodes(e, {
                page_size: "",
                vid: "",
                lid: "",
                page_num: "",
                page_context: "",
                detail_page_type: "1"
            }, {
                cacheKey: `tencent:episodes:${e}:curated`,
                ttl: 7200000
            }, !0);
        }).call(this);
    }
    getEpisodesPage(e, t = 0, r) {
        return ay(function*() {
            return this.requestEpisodes(e, {
                page_context: aw.stringify({
                    chapter_name: "",
                    cid: e,
                    detail_page_type: "1",
                    episode_begin: 30 * t + 1,
                    episode_end: 30 * t + 30,
                    episode_step: 30,
                    id_type: "1",
                    lid: "",
                    list_page_context: "",
                    mvl_strategy_id: "",
                    need_tab: "1",
                    order: "",
                    page_num: t,
                    page_size: 34,
                    req_from: "web_vsite",
                    req_from_second_type: "",
                    req_type: "0",
                    siteName: "",
                    sub_chapter_name: "",
                    tab_type: "1"
                })
            }, `tencent:episodes:${e}:${t}`, !1, r);
        }).call(this);
    }
    internalGetEpisodes(e, t, r) {
        return ay(function*() {
            if (!t) return this.getEpisodesPage(e, 0, r);
            let n = Math.floor((t - 1) / 30), i = yield this.getEpisodesPage(e, n, r);
            if (i.find((e)=>e.episodeNumber === t)) return i;
            let o = Math.max(...i.map((e)=>{
                var t;
                return null != (t = e.episodeNumber) ? t : 0;
            })), a = Math.min(...i.map((e)=>{
                var t;
                return null != (t = e.episodeNumber) ? t : 0;
            }));
            return t > o ? this.getEpisodesPage(e, n + 1, r) : t < a ? this.getEpisodesPage(e, n - 1, r) : [];
        }).call(this);
    }
    constructor(){
        super(), ab(this, "providerName", "tencent"), ab(this, "idSchema", ad), ab(this, "PROVIDER_SPECIFIC_BLACKLIST", "拍摄花絮|制作花絮|幕后花絮|未播花絮|独家花絮|花絮特辑|预告片|先导预告|终极预告|正式预告|官方预告|彩蛋片段|删减片段|未播片段|番外彩蛋|精彩片段|精彩看点|精彩回顾|精彩集锦|看点解析|看点预告|NG镜头|NG花絮|番外篇|番外特辑|制作特辑|拍摄特辑|幕后特辑|导演特辑|演员特辑|片尾曲|插曲|主题曲|背景音乐|OST|音乐MV|歌曲MV|前季回顾|剧情回顾|往期回顾|内容总结|剧情盘点|精选合集|剪辑合集|混剪视频|独家专访|演员访谈|导演访谈|主创访谈|媒体采访|发布会采访|抢先看|抢先版|试看版|短剧|vlog|纯享|加更|reaction|精编|会员版|Plus|独家版|特别版|短片|合唱"), this.fetch.setCookie({
            pgv_pvid: "40b67e3b06027f3d",
            video_platform: "2",
            vversion_name: "8.2.95",
            video_bucketid: "4",
            video_omgid: "0a1ff6bc9407c0b1cff86ee5d359614d"
        }), this.fetch.setHeaders({
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
        });
    }
}, aN = class extends n6 {
    parseProviderUrl(e) {
        return aI(function*() {
            var t, r;
            if (!e.hostname.includes("youku.com")) return null;
            let n = e.searchParams.get("showid") || e.searchParams.get("showId") || e.searchParams.get("s") || void 0, i = e.searchParams.get("vid") || (null == (t = e.pathname.match(/\/v_show\/id_(.+)\.html$/)) ? void 0 : t[1]) || void 0;
            return n || i ? (!n && i && (n = (null == (r = yield this.getVideoInfo(i)) ? void 0 : r.show_id) || void 0), function(e) {
                for(var t = 1; t < arguments.length; t++){
                    var r = null != arguments[t] ? arguments[t] : {}, n = Object.keys(r);
                    "function" == typeof Object.getOwnPropertySymbols && (n = n.concat(Object.getOwnPropertySymbols(r).filter(function(e) {
                        return Object.getOwnPropertyDescriptor(r, e).enumerable;
                    }))), n.forEach(function(t) {
                        aE(e, t, r[t]);
                    });
                }
                return e;
            }({}, n ? {
                showId: n
            } : {}, i ? {
                vid: i
            } : {})) : null;
        }).call(this);
    }
    get token() {
        var e, t;
        return (null != (t = null == (e = this.fetch.getCookie("_m_h5_tk")) ? void 0 : e.split("_")[0]) ? t : "").substring(0, 32);
    }
    get cna() {
        var e;
        return null != (e = this.fetch.getCookie("cna")) ? e : "";
    }
    getEpisodes(e, t, r) {
        return aI(function*() {
            var n, i, o, a, s, l;
            let u = this.parseIdString(e);
            if (!u) return [];
            let c = u.showId;
            if (u.vid) {
                let e = yield this.getVideoInfo(u.vid);
                if (!(c = c || (null == e ? void 0 : e.show_id) || "") || !e) return [];
                let r = e.category.includes("综艺") ? io(e.title) : {
                    episodeNumber: null,
                    part: "whole",
                    edition: "main"
                }, a = null == (n = e.stage) ? void 0 : n.match(/^(\d{4})(\d{2})(\d{2})$/);
                return [
                    {
                        provider: this.providerName,
                        episodeId: this.generateIdString({
                            showId: c,
                            vid: e.id
                        }),
                        episodeTitle: e.title,
                        episodeNumber: null != (o = null != (i = null != t ? t : r.episodeNumber) ? i : e.seq) ? o : 0,
                        episodePart: r.part,
                        episodeEdition: r.edition,
                        airDate: a ? ii(`${a[1]}-${a[2]}-${a[3]}`) : ii(e.published)
                    }
                ];
            }
            if (!c) return [];
            let d = t ? Math.max(1, Math.ceil(t / 20)) : 1;
            try {
                let e = yield this.getEpisodesPage(c, d, 20), n = [
                    ...null != (a = null == e ? void 0 : e.videos) ? a : []
                ];
                if (!n.some((e)=>e.category.includes("综艺"))) {
                    let e = n.filter((e)=>!this.episodeBlacklistPattern.test(e.title)).map((e, t)=>{
                        var r;
                        return {
                            provider: this.providerName,
                            episodeId: this.generateIdString({
                                showId: c,
                                vid: e.id
                            }),
                            episodeTitle: e.title,
                            episodeNumber: null != (r = e.seq) ? r : (d - 1) * 20 + t + 1,
                            episodePart: "whole",
                            episodeEdition: "main"
                        };
                    });
                    return iu(e, t, r);
                }
                let i = Number(null != (s = null == e ? void 0 : e.total) ? s : 0), o = Math.max(1, Math.ceil(i / 20)), u = Math.min(o, 20), h = [
                    ...n
                ];
                for(let e = 1; e <= u; e += 1){
                    if (e === d) continue;
                    let t = yield this.getEpisodesPage(c, e, 20);
                    h.push(...null != (l = null == t ? void 0 : t.videos) ? l : []);
                }
                let f = [
                    ...h
                ].sort((e, t)=>{
                    var r, n, i, o, a, s;
                    return (null != (n = null != (r = e.stage) ? r : e.published) ? n : "").localeCompare(null != (o = null != (i = t.stage) ? i : t.published) ? o : "") || (null != (a = e.seq) ? a : Number.MAX_SAFE_INTEGER) - (null != (s = t.seq) ? s : Number.MAX_SAFE_INTEGER);
                }), p = Array.from(new Set(f.filter((e)=>"main" === io(e.title).edition && !this.episodeBlacklistPattern.test(e.title)).map((e)=>e.stage).filter((e)=>!!e))), m = new Map(p.map((e, t)=>[
                        e,
                        t + 1
                    ])), g = f.map((e)=>{
                    var t, r, n, i;
                    let o = io(e.title), a = "main" === o.edition && this.episodeBlacklistPattern.test(e.title), s = null == (t = e.stage) ? void 0 : t.match(/^(\d{4})(\d{2})(\d{2})$/);
                    return {
                        provider: this.providerName,
                        episodeId: this.generateIdString({
                            showId: c,
                            vid: e.id
                        }),
                        episodeTitle: e.title,
                        episodeNumber: null != (i = null != (n = o.episodeNumber) ? n : m.get(null != (r = e.stage) ? r : "")) ? i : 0,
                        episodePart: o.part,
                        episodeEdition: a ? "bonus" : o.edition,
                        airDate: s ? ii(`${s[1]}-${s[2]}-${s[3]}`) : ii(e.published)
                    };
                });
                return iu(g, t, r);
            } catch (e) {
                return this.logger.error("获取分集失败，showId：", c, "错误：", e), [];
            }
        }).call(this);
    }
    getSegments(e) {
        return aI(function*() {
            var t;
            let { vid: r } = null != (t = this.parseIdString(e)) ? t : {};
            if (!r) return [];
            try {
                yield this.ensureTokenCookie();
                let e = yield this.getVideoInfo(r);
                if (!e) return this.logger.warn("获取分集信息失败，vid：", r), [];
                let t = e.totalMat;
                if (0 === t) return this.logger.warn("视频时长为0，无法获取弹幕，vid：", r), [];
                return Array.from({
                    length: t
                }, (e, t)=>({
                        provider: this.providerName,
                        startTime: 60 * t,
                        segmentId: t.toString()
                    }));
            } catch (e) {
                return this.logger.error("获取分段信息失败，vid：", r, "错误：", e), [];
            }
        }).call(this);
    }
    getComments(e, t) {
        return aI(function*() {
            var r;
            let { vid: n } = null != (r = this.parseIdString(e)) ? r : {};
            if (!n) return [];
            try {
                return yield this.ensureTokenCookie(), this.getDanmuContentByMat(n, parseInt(t, 10));
            } catch (e) {
                return this.logger.error("获取弹幕信息失败，vid：", n, "错误：", e), [];
            }
        }).call(this);
    }
    getVideoInfo(e) {
        return aI(function*() {
            return (yield this.fetch.get("https://openapi.youku.com/v2/videos/show_basic.json", {
                params: {
                    client_id: "53e6cc67237fc59a",
                    package: "com.huawei.hwvplayer.youku",
                    video_id: e
                },
                schema: ax,
                cache: {
                    cacheKey: `youku:segments:${e}`
                }
            })).data;
        }).call(this);
    }
    getEpisodesPage(e, t, r) {
        return aI(function*() {
            return (yield this.fetch.get("https://openapi.youku.com/v2/shows/videos.json", {
                params: {
                    client_id: "53e6cc67237fc59a",
                    package: "com.huawei.hwvplayer.youku",
                    ext: "show",
                    show_id: e,
                    page: t.toString(),
                    count: r.toString()
                },
                schema: aO,
                cache: {
                    cacheKey: `youku:episodes:${e}:${t}:${r}`
                }
            })).data;
        }).call(this);
    }
    getDanmuContentByMat(e, t) {
        return aI(function*() {
            if (!this.token) return this.logger.error("无法获取弹幕，_m_h5_tk 缺失"), [];
            let r = {
                pid: 0,
                ctype: 10004,
                sver: "3.1.0",
                cver: "v1.0",
                ctime: Date.now(),
                guid: this.cna,
                vid: e,
                mat: t,
                mcount: 1,
                type: 1
            }, n = JSON.stringify(Object.fromEntries(Object.entries(r).sort())), i = nG.stringify(o5.parse(n));
            r.msg = i, r.sign = this.generateMsgSign(i);
            let o = "24679788", a = JSON.stringify(r), s = Date.now().toString();
            try {
                var l, u, c;
                let e = null != (c = null == (u = (yield this.fetch.get("https://acs.youku.com/h5/mopen.youku.danmu.list/1.0/", {
                    params: {
                        jsv: "2.7.0",
                        appKey: o,
                        t: s,
                        sign: this.generateTokenSign(s, o, a),
                        api: "mopen.youku.danmu.list",
                        v: "1.0",
                        type: "originaljson",
                        dataType: "jsonp",
                        timeout: "20000",
                        jsonpIncPrefix: "utility",
                        data: a
                    },
                    headers: {
                        Referer: "https://v.youku.com"
                    },
                    successStatus: [
                        200
                    ],
                    schema: ne({
                        data: r9({
                            result: rz().transform((e)=>nY(e, aS)).optional()
                        })
                    })
                })).data) || null == (l = u.data.result) ? void 0 : l.data.result) ? c : [];
                return this.logger.info("获取到分段", t, "的弹幕", e.length, "条"), e;
            } catch (r) {
                return this.logger.error("解析弹幕响应失败，vid：", e, "mat：", t, "错误：", r), [];
            }
        }).call(this);
    }
    generateMsgSign(e) {
        return iS(`${e}MkmC9SoIw6xCkSKHhJ7b5D2r51kBiREr`).toString().toLowerCase();
    }
    generateTokenSign(e, t, r) {
        return iS([
            this.token,
            e,
            t,
            r
        ].join("&")).toString().toLowerCase();
    }
    ensureTokenCookie() {
        return aI(function*() {
            this.fetch.cookie = {};
            try {
                yield this.fetch.get("https://log.mmstat.com/eg.js", {
                    headers: {
                        Cookie: "",
                        "If-None-Match": ""
                    }
                });
            } catch (e) {
                this.logger.warn("无法连接到 youku.com 获取 'cna' cookie。错误：", e);
            }
            try {
                yield this.fetch.get("https://acs.youku.com/h5/mtop.com.youku.aplatform.weakget/1.0/?jsv=2.5.1&appKey=24679788");
            } catch (e) {
                this.logger.error("无法连接到 acs.youku.com 获取令牌 cookie。弹幕获取很可能会失败。错误：", e);
            }
            this.cna && this.token || this.logger.warn("未能获取到弹幕签名所需的全部 cookie。 cna：", this.cna, "token：", this.token);
        }).call(this);
    }
    constructor(){
        super(), aE(this, "providerName", "youku"), aE(this, "idSchema", a_), aE(this, "PROVIDER_SPECIFIC_BLACKLIST", "^(.*?)(抢先(版|篇)?|加更(版|篇)?|花絮|预告|特辑|彩蛋|专访|幕后(故事|花絮)?|直播|纯享|未播|衍生|会员(专属|加长)?|片花|精华|看点|速览|解读|reaction|影评|少年的挑战|同学录)(.*?)$"), this.fetch.setHeaders({
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
        });
    }
}, aj = class extends n6 {
    parseProviderUrl(e) {
        return of(function*() {
            var t, r, n;
            if (!e.hostname.includes("iqiyi.com")) return null;
            let i = null != (n = e.searchParams.get("entityId")) ? n : e.searchParams.get("tvid");
            if (i) return {
                entityId: i,
                episodeId: i
            };
            let o = null == (t = e.pathname.match(/^\/v_([^/.]+)\.html$/)) ? void 0 : t[1];
            if (o) {
                let e = this.videoIdToEntityId(o);
                return e ? {
                    entityId: e,
                    episodeId: e
                } : null;
            }
            if (!(null == (r = e.pathname.match(/^\/a_([^/.]+)\.html$/)) ? void 0 : r[1])) return null;
            let a = yield this.fetch.get(e.toString()), s = this.extractVideoIdFromIqiyiHtml(a.data);
            if (!s) return null;
            let l = this.videoIdToEntityId(s);
            return l ? {
                entityId: l
            } : null;
        }).call(this);
    }
    videoIdToEntityId(e) {
        try {
            let t = parseInt(e, 36), r = BigInt(t) ^ BigInt(0x75706971676c);
            return (r < BigInt(9e5) ? BigInt(100) * (r + BigInt(9e5)) : r).toString();
        } catch (t) {
            return this.logger.error("将 video_id '", e, "' 转换为 entity_id 时出错：", t), null;
        }
    }
    extractVideoIdFromIqiyiHtml(e) {
        var t, r;
        return null != (r = null == (t = e.match(/v_([^"'?#\s<>/]+)\.html/)) ? void 0 : t[1]) ? r : null;
    }
    getEpisodes(e, t, r) {
        return of(function*() {
            var n, i, o;
            let a = this.parseIdString(e);
            if (!a) return [];
            let s = io(null != (i = null == r ? void 0 : r.episodeName) ? i : "");
            if (a.episodeId) return [
                {
                    provider: this.providerName,
                    episodeId: this.generateIdString(a),
                    episodeTitle: (null == r || null == (n = r.episodeName) ? void 0 : n.trim()) || a.episodeId,
                    episodeNumber: null != (o = null != t ? t : s.episodeNumber) ? o : 1,
                    episodePart: s.part,
                    episodeEdition: s.edition,
                    airDate: null == r ? void 0 : r.airDate
                }
            ];
            let l = [];
            try {
                l = yield this.getEpisodesV3(a.entityId, null !== s.episodeNumber, r);
            } catch (e) {
                this.logger.warn("新版API (v3) 获取分集时发生错误：", e), l = [];
            }
            return iu(l, t, r);
        }).call(this);
    }
    getSegments(e) {
        return of(function*() {
            var t;
            let r = this.parseIdString(e);
            if (!r) return [];
            let n = yield this.getVideoBaseInfo(null != (t = r.episodeId) ? t : r.entityId), i = null == n ? void 0 : n.durationSec;
            return i ? Array.from({
                length: Math.floor(i / 300) + 1
            }, (e, t)=>({
                    provider: this.providerName,
                    startTime: 300 * t,
                    segmentId: (t + 1).toString()
                })) : [];
        }).call(this);
    }
    getComments(e, t) {
        return of(function*() {
            var r;
            let n = this.parseIdString(e);
            if (!n) return [];
            let i = null != (r = n.episodeId) ? r : n.entityId;
            if (!i || i.length < 4) return [];
            let o = i.slice(-4, -2), a = i.slice(-2), s = `http://cmts.iqiyi.com/bullet/${o}/${a}/${i}_300_${t}.z`;
            this.logger.debug("URL构建: s1=", o, "s2=", a, "完整URL=", s);
            let l = yield this.fetch.get(s, {
                zlibMode: !0
            }), u = this.xmlParser.parse(l.data), { success: c, data: d, error: h } = od.safeParse(u);
            return c ? d : (this.logger.warn("解析弹幕数据时发生错误：", ea(h)), []);
        }).call(this);
    }
    getEpisodesV3(e, t = !1, r) {
        return of(function*() {
            let n = {
                entity_id: e,
                device_id: "qd5fwuaj4hunxxdgzwkcqmefeb3ww5hx",
                auth_cookie: "",
                user_id: "0",
                vip_type: "-1",
                vip_status: "0",
                conduit_id: "",
                pcv: "13.082.22866",
                app_version: "13.082.22866",
                ext: "",
                app_mode: "standard",
                scale: "100",
                timestamp: Date.now().toString(),
                src: "pca_tvg",
                os: "",
                ad_ext: '{"r":"2.2.0-ares6-pure"}'
            };
            n.sign = this.createSign(n);
            try {
                let e = yield this.fetch.get("https://www.iqiyi.com/prelw/tvg/v2/lw/base_info", {
                    params: n,
                    schema: ol
                });
                if (!e.data) return [];
                let s = [], l = t || ic(e.data.filter((e)=>!this.episodeBlacklistPattern.test(e.title)).flatMap((e)=>{
                    var t;
                    return [
                        null != (t = e.short_display_name) ? t : "",
                        e.title
                    ];
                }), r), u = 1;
                for (let t of e.data){
                    var i, o, a;
                    if (17 === t.mark_type_show) continue;
                    let e = this.videoIdToEntityId(t.videoId);
                    if (!e || !l && this.episodeBlacklistPattern.test(t.title)) continue;
                    let r = l ? io(`${null != (i = t.short_display_name) ? i : ""} ${t.title}`) : {
                        episodeNumber: null,
                        part: "whole",
                        edition: "main"
                    };
                    s.push({
                        provider: this.providerName,
                        episodeId: this.generateIdString({
                            entityId: e,
                            episodeId: e
                        }),
                        episodeTitle: t.title,
                        episodeNumber: l ? null != (o = r.episodeNumber) ? o : 0 : t.short_display_name && null != (a = this.getEpisodeIndexFromTitle(t.short_display_name)) ? a : u,
                        episodePart: r.part,
                        episodeEdition: r.edition
                    }), u += 1;
                }
                return s;
            } catch (e) {
                return this.logger.error("获取分集时发生错误：", e), [];
            }
        }).call(this);
    }
    createSign(e) {
        let t = Object.keys(e).filter((e)=>"sign" !== e).sort().map((t)=>{
            var r;
            return `${t}=${null != (r = e[t]) ? r : ""}`;
        }).join("&");
        return iS(`${t}&secret_key=howcuteitis`).toString().toUpperCase();
    }
    getVideoBaseInfo(e) {
        return of(function*() {
            var t;
            return null == (t = (yield this.fetch.get(`https://pcw-api.iqiyi.com/video/video/baseinfo/${e}`, {
                schema: ou,
                cache: {
                    cacheKey: `iqiyi:video:baseinfo:${e}`
                }
            })).data) ? void 0 : t.data;
        }).call(this);
    }
    constructor(){
        super(), op(this, "providerName", "iqiyi"), op(this, "xmlParser", new ot({
            htmlEntities: !0
        })), op(this, "idSchema", or), op(this, "PROVIDER_SPECIFIC_BLACKLIST", "^(.*?)(抢先(版|篇)?|加更(版|篇)?|花絮|预告|特辑|彩蛋|专访|幕后(故事|花絮)?|直播|纯享|未播|衍生|番外|会员(专属|加长)?|片花|精华|看点|速览|解读|reaction|影评)(.*?)$"), this.fetch.setCookie({
            pgv_pvid: "40b67e3b06027f3d",
            video_platform: "2",
            vversion_name: "8.2.95",
            video_bucketid: "4",
            video_omgid: "0a1ff6bc9407c0b1cff86ee5d359614d"
        }), this.fetch.setHeaders({
            "User-Agent": "Mozilla/5.0 (Linux; Android 6.0; Nexus 5 Build/MRA58N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Mobile Safari/537.36 Edg/136.0.0.0"
        });
    }
}, a$ = class extends n6 {
    parseProviderUrl(e) {
        return iO(function*() {
            if ("www.bilibili.com" !== e.hostname && "bilibili.com" !== e.hostname) return null;
            let t = e.pathname.match(/^\/bangumi\/play\/ss(\d+)$/);
            if (t) return {
                seasonId: t[1]
            };
            let r = e.pathname.match(/^\/bangumi\/play\/ep(\d+)\/?$/);
            return r ? this.getPgcSeasonId(r[1]) : null;
        }).call(this);
    }
    getEpisodes(e, t, r) {
        return iO(function*() {
            var n, i;
            let o = this.parseIdString(e);
            if (!o) return [];
            let a = [], s = yield this.getPgcEpisodes(o.seasonId), l = null !== io(null != (n = null == r ? void 0 : r.episodeName) ? n : "").episodeNumber || ic((null != s ? s : []).flatMap((e)=>[
                    e.title,
                    e.show_title,
                    e.long_title
                ]).filter((e)=>!this.episodeBlacklistPattern.test(e)), r), u = 1;
            for (let e of null != s ? s : []){
                if ("预告" === e.badge) {
                    this.logger.warn("预告，跳过，title：", e.title);
                    continue;
                }
                let t = l ? io([
                    e.title,
                    e.show_title,
                    e.long_title
                ].filter(Boolean).join(" ")) : {
                    episodeNumber: null,
                    part: "whole",
                    edition: "main"
                };
                if (!l && this.episodeBlacklistPattern.test(e.title)) {
                    this.logger.warn("黑名单，跳过，title：", e.title);
                    continue;
                }
                a.push({
                    provider: this.providerName,
                    episodeId: this.generateIdString({
                        seasonId: o.seasonId,
                        aid: e.aid.toString(),
                        cid: e.cid.toString()
                    }),
                    episodeTitle: e.show_title || e.title,
                    episodeNumber: l ? null != (i = t.episodeNumber) ? i : 0 : u,
                    episodePart: t.part,
                    episodeEdition: t.edition
                }), u += 1;
            }
            if (o.aid && o.cid) {
                let e = a.find((e)=>{
                    let t = this.parseIdString(e.episodeId);
                    return (null == t ? void 0 : t.aid) === o.aid && (null == t ? void 0 : t.cid) === o.cid;
                });
                return e ? [
                    il(e, t)
                ] : [];
            }
            return iu(a, t, r);
        }).call(this);
    }
    getSegments(e) {
        return iO(function*() {
            var t;
            let { aid: r, cid: n, seasonId: i } = null != (t = this.parseIdString(e)) ? t : {};
            if (!r || !n || !i) return [];
            let o = yield this.getPgcEpisodes(i), a = null == o ? void 0 : o.find((e)=>e.aid === parseInt(r, 10) && e.cid === parseInt(n, 10));
            return a ? Array.from({
                length: Math.floor(a.duration / 1000 / 360) + 1
            }, (e, t)=>({
                    provider: this.providerName,
                    startTime: 360 * t,
                    segmentId: (t + 1).toString()
                })) : [];
        }).call(this);
    }
    getComments(e, t) {
        return iO(function*() {
            var r;
            let { aid: n, cid: i, seasonId: o } = null != (r = this.parseIdString(e)) ? r : {};
            if (!n || !i || !o) return this.logger.warn("aid：", n, "cid：", i, "seasonId：", o, "不存在"), null;
            let a = yield this.getPgcEpisodes(o);
            if (!(null == a ? void 0 : a.find((e)=>e.aid === parseInt(n, 10) && e.cid === parseInt(i, 10)))) return this.logger.warn("未找到分集，aid：", n, "cid：", i, "seasonId：", o), null;
            let s = yield this.fetchCommentsForCid(n, i, t);
            return s ? s.map((e)=>{
                var t, r;
                if (!e.progress) return null;
                let n = (null == (t = e.content) ? void 0 : t.toString().replace(/\0/g, "")) || "";
                return n && null != (r = n4.safeParse({
                    id: e.id.toString(),
                    timestamp: e.progress / 1000,
                    mode: e.mode,
                    color: e.color,
                    content: n,
                    likeCount: e.likeNum
                }).data) ? r : null;
            }) : (this.logger.warn("未找到弹幕，aid：", n, "cid：", i, "segmentId：", t), null);
        }).call(this);
    }
    getPgcEpisodes(e) {
        return iO(function*() {
            var t;
            return null == (t = (yield this.fetch.get("https://api.bilibili.com/pgc/view/web/ep/list", {
                params: {
                    season_id: e
                },
                schema: i_,
                cache: {
                    cacheKey: `bilibili:episodes:${e}`
                }
            })).data) ? void 0 : t.result.episodes;
        }).call(this);
    }
    getPgcSeasonId(e) {
        return iO(function*() {
            var t, r;
            let n = null == (r = (yield this.fetch.get("https://api.bilibili.com/pgc/view/web/season", {
                params: {
                    ep_id: e
                },
                cache: {
                    cacheKey: `bilibili:season:${e}`
                }
            })).data) || null == (t = r.result) ? void 0 : t.season_id;
            return null == n || "" === n ? null : {
                seasonId: n.toString()
            };
        }).call(this);
    }
    fetchCommentsForCid(e, t, r) {
        return iO(function*() {
            try {
                let n = yield this.fetch.get("https://api.bilibili.com/x/v2/dm/web/seg.so", {
                    params: {
                        type: "1",
                        oid: t,
                        pid: e,
                        segment_index: r
                    },
                    base64Data: !0
                });
                if (404 === n.statusCode || 304 === n.statusCode) return null;
                return iv.community.service.dm.v1.DmSegMobileReply.decode(function(e) {
                    let t = nG.parse(e), r = new Uint8Array(t.sigBytes);
                    for(let e = 0; e < t.sigBytes; e++){
                        let n = e >>> 2, i = e % 4;
                        r[e] = t.words[n] >>> 24 - 8 * i & 0xff;
                    }
                    return r;
                }(n.data)).elems;
            } catch (n) {
                this.logger.error("获取分段", r, "失败，aid：", e, "cid：", t, "错误：", n);
            }
            return null;
        }).call(this);
    }
    constructor(){
        super(), ik(this, "providerName", "bilibili"), ik(this, "idSchema", ib), this.fetch.setHeaders({
            Referer: "https://www.bilibili.com/",
            "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
        });
    }
}, aT = class extends n6 {
    parseProviderUrl(e) {
        return o2(function*() {
            if ("www.mgtv.com" !== e.hostname && "mgtv.com" !== e.hostname) return null;
            let t = e.pathname.match(/^\/h\/([^/.]+)\.html$/);
            if (t) return {
                dramaId: t[1]
            };
            let r = e.pathname.match(/^\/b\/([^/]+)\/([^/.]+)\.html$/);
            return r ? {
                dramaId: r[1],
                videoId: r[2]
            } : null;
        })();
    }
    search(e) {
        return o2(function*() {
            var t;
            let { success: r, data: n, error: i } = nW.safeParse(e);
            if (!r) return this.logger.error("搜索参数无效，错误：", ea(i)), [];
            let { seriesName: o, season: a, airDate: s } = n;
            if (!o) return [];
            let l = yield this.fetch.get("https://mobileso.bz.mgtv.com/msite/search/v2", {
                params: {
                    q: o,
                    pc: 30,
                    pn: 1,
                    sort: -99,
                    ty: 0,
                    du: 0,
                    pt: 0,
                    corr: 1,
                    abroad: 0,
                    _support: "10000000000000000"
                },
                schema: oY
            });
            if (!(null == (t = l.data) ? void 0 : t.length)) return this.logger.warn("搜索结果为空"), [];
            let u = [];
            for (let e of l.data){
                if (e.mediaType === nq.Movie) {
                    u.push({
                        provider: this.providerName,
                        dramaId: e.dramaId,
                        dramaTitle: e.title,
                        season: 1
                    });
                    continue;
                }
                let t = yield this.getEpisodeInfo(e.dramaId, s);
                for (let r of null != t ? t : [])u.push({
                    provider: this.providerName,
                    dramaId: e.dramaId,
                    dramaTitle: r.t3,
                    season: null != a ? a : 1
                });
            }
            return u;
        }).call(this);
    }
    getEpisodes(e, t, r) {
        return o2(function*() {
            var n;
            let i = this.parseIdString(e);
            if (!i) return [];
            let o = yield this.getEpisodeInfo(i.dramaId);
            if (!(null == o ? void 0 : o.length)) return [];
            let a = null !== io(null != (n = null == r ? void 0 : r.episodeName) ? n : "").episodeNumber || ic(o.filter((e)=>!this.episodeBlacklistPattern.test(e.t1) && !this.episodeBlacklistPattern.test(e.t3)).flatMap((e)=>[
                    e.t1,
                    e.t3
                ]), r), s = (a ? o : o.filter((e)=>!this.episodeBlacklistPattern.test(e.t1) && !this.episodeBlacklistPattern.test(e.t2))).map((e, t)=>{
                var r, n;
                let o = a ? io(`${e.t1} ${e.t3}`) : {
                    episodeNumber: null,
                    part: "whole",
                    edition: "main"
                };
                return {
                    provider: this.providerName,
                    episodeId: this.generateIdString({
                        dramaId: i.dramaId,
                        videoId: e.video_id
                    }),
                    episodeTitle: e.t3,
                    episodeNumber: a ? null != (r = o.episodeNumber) ? r : 0 : null != (n = this.getEpisodeIndexFromTitle(e.t2)) ? n : t + 1,
                    episodePart: o.part,
                    episodeEdition: o.edition,
                    airDate: e.t2
                };
            });
            if (i.videoId) {
                let e = s.find((e)=>{
                    var t;
                    return (null == (t = this.parseIdString(e.episodeId)) ? void 0 : t.videoId) === i.videoId;
                });
                return e ? [
                    il(e, t)
                ] : [];
            }
            return iu(s, t, r);
        }).call(this);
    }
    getSegments(e) {
        return o2(function*() {
            let t = this.parseIdString(e);
            if (!t) return [];
            let r = yield this.getEpisodeInfo(t.dramaId);
            if (!(null == r ? void 0 : r.length)) return this.logger.warn("没有找到对应的剧集", t.dramaId), [];
            let n = r.find((e)=>e.video_id === t.videoId);
            return n ? Array.from({
                length: Math.ceil(n.time / 60)
            }, (e, t)=>({
                    provider: this.providerName,
                    startTime: 60 * t,
                    segmentId: t.toString()
                })) : (this.logger.warn("没有找到对应的集数", t.dramaId, t.videoId), []);
        }).call(this);
    }
    getComments(e, t) {
        return o2(function*() {
            var r, n, i;
            let o = this.parseIdString(e);
            if (!o) return [];
            let a = yield this.fetch.get("https://galaxy.bz.mgtv.com/getctlbarrage", {
                params: {
                    version: "8.1.39",
                    abroad: 0,
                    uuid: "",
                    os: "10.15.7",
                    platform: 0,
                    mac: "",
                    cid: o.dramaId,
                    vid: o.videoId,
                    pid: "",
                    ticket: ""
                },
                schema: oX,
                cache: {
                    cacheKey: `mgtv:comment_config:${o.dramaId}_${o.videoId}`,
                    ttl: 86400000
                }
            });
            return a.data && null != (i = (yield this.fetch.get(`https://${null == (r = a.data) ? void 0 : r.cdn_list[0]}/${null == (n = a.data) ? void 0 : n.cdn_version}/${t}.json`, {
                schema: o0
            })).data) ? i : [];
        }).call(this);
    }
    getEpisodeInfo(e, t) {
        return o2(function*() {
            var r, n, i, o, a;
            let s = "";
            try {
                t && (s = function(e, t, r) {
                    let n = (void 0) ?? ox.locale ?? o_, i = (void 0) ?? void 0 ?? ox.firstWeekContainsDate ?? ox.locale?.options?.firstWeekContainsDate ?? 1, o = (void 0) ?? void 0 ?? ox.weekStartsOn ?? ox.locale?.options?.weekStartsOn ?? 0, a = oS(e, void 0);
                    if (!(a instanceof Date || "object" == typeof a && "[object Date]" === Object.prototype.toString.call(a)) && "number" != typeof a || isNaN(+oS(a))) throw RangeError("Invalid time value");
                    let s = t.match(oV).map((e)=>{
                        let t = e[0];
                        return "p" === t || "P" === t ? (0, oL[t])(e, n.formatLong) : e;
                    }).join("").match(oq).map((e)=>{
                        if ("''" === e) return {
                            isToken: !1,
                            value: "'"
                        };
                        let t = e[0];
                        if ("'" === t) {
                            var r;
                            let t;
                            return {
                                isToken: !1,
                                value: (t = (r = e).match(oH)) ? t[1].replace(oW, "'") : r
                            };
                        }
                        if (oA[t]) return {
                            isToken: !0,
                            value: e
                        };
                        if (t.match(oK)) throw RangeError("Format string contains an unescaped latin alphabet character `" + t + "`");
                        return {
                            isToken: !1,
                            value: e
                        };
                    });
                    n.localize.preprocessor && (s = n.localize.preprocessor(a, s));
                    let l = {
                        firstWeekContainsDate: i,
                        weekStartsOn: o,
                        locale: n
                    };
                    return s.map((r)=>{
                        if (!r.isToken) return r.value;
                        let i = r.value;
                        return (oR.test(i) || oZ.test(i)) && function(e, t, r) {
                            var n, i, o;
                            let a, s = (n = e, i = t, o = r, a = "Y" === n[0] ? "years" : "days of the month", `Use \`${n.toLowerCase()}\` instead of \`${n}\` (in \`${i}\`) for formatting ${a} to the input \`${o}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`);
                            if (console.warn(s), oU.includes(e)) throw RangeError(s);
                        }(i, t, String(e)), (0, oA[i[0]])(a, i, n.localize, l);
                    }).join("");
                }(t, "yyyyMM"));
            } catch (e) {
                this.logger.warn("Failed to format air date", e);
            }
            let l = [], u = yield this.getEpisodeInfoByMonth(e, s);
            if (l.push(...null != (n = null == u || null == (r = u.data) ? void 0 : r.list) ? n : []), !s && (null == u ? void 0 : u.data.tab_m.length)) for (let t of (this.logger.warn("没有指定月份，拉取全部月份"), null != (i = null == u ? void 0 : u.data.tab_m) ? i : [])){
                let r = yield this.getEpisodeInfoByMonth(e, t.m);
                l.push(...null != (a = null == r || null == (o = r.data) ? void 0 : o.list) ? a : []);
            }
            return function(e, t) {
                let r = new Map();
                for(let n = 0; n < e.length; n++){
                    let i = e[n], o = t(i);
                    r.has(o) || r.set(o, i);
                }
                return Array.from(r.values());
            }(l, (e)=>e.video_id);
        }).call(this);
    }
    getEpisodeInfoByMonth(e, t) {
        return o2(function*() {
            return (yield this.fetch.get("https://pcweb.api.mgtv.com/variety/showlist", {
                params: {
                    allowedRC: 1,
                    collection_id: e,
                    month: t,
                    page: 1,
                    _support: "10000000"
                },
                schema: oJ,
                cache: `mgtv_episode_info_${e}_${t}`,
                successStatus: [
                    200
                ]
            })).data;
        }).call(this);
    }
    constructor(){
        super(), o3(this, "providerName", "mgtv"), o3(this, "idSchema", oG), o3(this, "PROVIDER_SPECIFIC_BLACKLIST", "^(.*?)(抢先(看|版)|加更(版)?|花絮|预告|特辑|(特别|惊喜|纳凉)?企划|彩蛋|专访|幕后(花絮)?|直播|纯享|未播|衍生|番外|合伙人手记|会员(专享|加长)|片花|精华|看点|速看|解读|reaction|超前营业|超前(vlog)?|陪看(记)?|.{3,}篇|影评)(.*?)$"), this.fetch.setHeaders({
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
            Referer: "https://www.mgtv.com/",
            "Sec-Fetch-Site": "same-site",
            "Sec-Fetch-Mode": "cors",
            "Sec-Fetch-Dest": "empty"
        });
    }
}, aA = class extends n6 {
    get deviceId() {
        return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (e)=>{
            let t = 16 * Math.random() | 0;
            return ("x" === e ? t : 0x3 & t | 0x8).toString(16);
        }).toUpperCase();
    }
    search(e) {
        return as(function*() {
            let { success: t, data: r, error: n } = nW.safeParse(e);
            if (!t) return this.logger.error("搜索参数无效，错误：", ea(n)), [];
            let { seriesName: i, season: o } = r;
            if (!i) return [];
            let a = yield this.request("/m-station/search/drama", {
                params: {
                    keywords: i,
                    size: Math.max(10, null != o ? o : 1),
                    order: "match",
                    search_after: "",
                    isExecuteVipActivity: !0
                },
                cache: {
                    cacheKey: `renren:search:${i}`,
                    ttl: 86400000
                },
                schema: ae.transform((e)=>{
                    var t;
                    let r = at.safeParse(null == e ? void 0 : e.data);
                    return r.success ? null == (t = r.data) ? void 0 : t.searchDramaList : (this.logger.warn("搜索解析错误，错误：", ea(r.error), null == e ? void 0 : e.data), []);
                })
            });
            if (!a.data) return [];
            this.logger.info("搜索结果：", a.data);
            let s = [];
            var l, u = !1, c = !1;
            try {
                for(var d, h, f, p, m, g, v, y, b = function(e) {
                    var t, r, n, i = 2;
                    for("undefined" != typeof Symbol && (r = Symbol.asyncIterator, n = Symbol.iterator); i--;){
                        if (r && null != (t = e[r])) return t.call(e);
                        if (n && null != (t = e[n])) return new ao(t.call(e));
                        r = "@@asyncIterator", n = "@@iterator";
                    }
                    throw TypeError("Object is not async iterable");
                }(a.data); u = !(y = yield b.next()).done; u = !1){
                    let e = y.value, t = e.title.replace(/<[^>]+>/g, "").replace(":", "："), r = yield this.getDramaInfo(e.id);
                    if (!r) {
                        this.logger.warn("详细信息未找到，title：", t, "id：", e.id);
                        continue;
                    }
                    if (!((null == (h = r.dramaInfo) || null == (d = h.enName) ? void 0 : d.includes(i)) || (null == (p = r.dramaInfo) || null == (f = p.title) ? void 0 : f.includes(i)) || t.includes(i) || (null == (m = e.name) ? void 0 : m.includes(i)))) {
                        this.logger.warn("置信度过低，跳过，title：", t, "id：", e.id);
                        continue;
                    }
                    let n = !1, a = null != (v = null == (g = r.dramaInfo) ? void 0 : g.seasonNo) ? v : 1;
                    null != o && a === o && (n = !0);
                    let l = {
                        provider: this.providerName,
                        dramaId: e.id,
                        dramaTitle: t,
                        season: a
                    };
                    if (s.push(l), n) {
                        this.logger.info("命中高置信度，忽略其他，title：", t, "id：", e.id), s = [
                            l
                        ];
                        break;
                    }
                }
            } catch (e) {
                c = !0, l = e;
            } finally{
                try {
                    u && null != b.return && (yield b.return());
                } finally{
                    if (c) throw l;
                }
            }
            return s;
        }).call(this);
    }
    getEpisodes(e, t, r) {
        return as(function*() {
            let n = this.parseIdString(e);
            if (!n) return [];
            let i = yield this.getDramaInfo(n.dramaId.toString());
            if (!i) return [];
            let o = i.episodeList.map((e)=>{
                var t;
                return {
                    provider: this.providerName,
                    episodeId: this.generateIdString({
                        dramaId: n.dramaId,
                        episodeId: e.id
                    }),
                    episodeTitle: e.title || `${null == (t = i.dramaInfo) ? void 0 : t.title} E${e.episodeNo}`,
                    episodeNumber: e.episodeNo
                };
            });
            if (null != n.episodeId) {
                let e = o.find((e)=>{
                    var t;
                    return (null == (t = this.parseIdString(e.episodeId)) ? void 0 : t.episodeId) === n.episodeId;
                });
                return e ? [
                    il(e, t)
                ] : [];
            }
            return iu(o, t, r);
        }).call(this);
    }
    getSegments() {
        return as(function*() {
            return [
                {
                    provider: this.providerName,
                    segmentId: "1",
                    startTime: 0
                }
            ];
        }).call(this);
    }
    getComments(e) {
        return as(function*() {
            let t = this.parseIdString(e);
            return (null == t ? void 0 : t.episodeId) ? this.fetchEpisodeDanmu(t.episodeId.toString()) : [];
        }).call(this);
    }
    getDramaInfo(e) {
        return as(function*() {
            return (yield this.request("/m-station/drama/page", {
                params: {
                    hsdrOpen: 0,
                    isAgeLimit: 0,
                    dramaId: e,
                    hevcOpen: 1
                },
                schema: ae.transform((t)=>{
                    let r = an.safeParse(null == t ? void 0 : t.data);
                    return r.success ? r.data : (this.logger.warn("详细信息解析错误，dramaId：", e, "错误：", ea(r.error), null == t ? void 0 : t.data), null);
                }),
                cache: {
                    cacheKey: `renren:dramaInfo:${e}`,
                    ttl: 86400000
                }
            })).data;
        }).call(this);
    }
    fetchEpisodeDanmu(e) {
        return as(function*() {
            let t = `https://static-dm.rrmj.plus/v1/produce/danmu/EPISODE/${e}`;
            return "choice" === this.providerConfig.renren.mode && (t = `https://static-dm.rrmj.plus/v1/produce/danmu/choice/EPISODE/${e}`), (yield this.fetch.get(t, {
                headers: {
                    Accept: "application/json"
                },
                schema: r8(r4().transform((e)=>{
                    var t;
                    return null != (t = ai.safeParse(e).data) ? t : null;
                })).transform((e)=>iy(e))
            })).data;
        }).call(this);
    }
    generateSignature({ method: e, aliId: t, timestampMs: r, path: n, sortedQuery: i, secret: o }) {
        let a = o4([
            e.toUpperCase(),
            `aliId:${t}`,
            `ct:${au}`,
            `cv:${ac}`,
            `t:${r}`,
            `${n}?${i}`
        ].join("\n"), o);
        return nG.stringify(a);
    }
    generateHeaders({ method: e, path: t, params: r }) {
        let n = Object.entries(r).sort((e, t)=>e[0].localeCompare(t[0])).map(([e, t])=>`${e}=${encodeURIComponent(String(t))}`).join("&"), i = Date.now(), o = this.deviceId, a = this.generateSignature({
            method: e,
            aliId: o,
            timestampMs: i,
            path: t,
            sortedQuery: n,
            secret: "ES513W0B1CsdUrR13Qk5EgDAKPeeKZY"
        });
        return {
            clientVersion: ac,
            deviceId: o,
            clientType: au,
            t: i.toString(),
            aliId: o,
            umid: o,
            token: "",
            cv: ac,
            ct: au,
            uet: "9",
            "x-ca-sign": a,
            Accept: "application/json"
        };
    }
    request(e, t) {
        var r, n;
        let { params: i = {} } = t, o = function(e, t) {
            if (null == e) return {};
            var r, n, i = function(e, t) {
                if (null == e) return {};
                var r, n, i = {}, o = Object.keys(e);
                for(n = 0; n < o.length; n++)r = o[n], t.indexOf(r) >= 0 || (i[r] = e[r]);
                return i;
            }(e, t);
            if (Object.getOwnPropertySymbols) {
                var o = Object.getOwnPropertySymbols(e);
                for(n = 0; n < o.length; n++)r = o[n], !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
            }
            return i;
        }(t, [
            "params"
        ]), a = this.generateHeaders({
            method: "GET",
            path: e,
            params: i
        });
        return this.fetch.get(`https://api.rrmj.plus${e}`, (r = function(e) {
            for(var t = 1; t < arguments.length; t++){
                var r = null != arguments[t] ? arguments[t] : {}, n = Object.keys(r);
                "function" == typeof Object.getOwnPropertySymbols && (n = n.concat(Object.getOwnPropertySymbols(r).filter(function(e) {
                    return Object.getOwnPropertyDescriptor(r, e).enumerable;
                }))), n.forEach(function(t) {
                    al(e, t, r[t]);
                });
            }
            return e;
        }({}, o), n = n = {
            headers: a,
            params: i
        }, Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(n)) : (function(e, t) {
            var r = Object.keys(e);
            if (Object.getOwnPropertySymbols) {
                var n = Object.getOwnPropertySymbols(e);
                r.push.apply(r, n);
            }
            return r;
        })(Object(n)).forEach(function(e) {
            Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(n, e));
        }), r));
    }
    constructor(){
        super(), al(this, "providerName", "renren"), al(this, "idSchema", o9), this.fetch.setHeaders({
            "User-Agent": "Mozilla/5.0",
            Origin: "https://rrsp.com.cn",
            Referer: "https://rrsp.com.cn/"
        });
    }
};
function aD(e = {}) {
    let t = {
        tencent: new az(),
        youku: new aN(),
        iqiyi: new aj(),
        bilibili: new a$(),
        mgtv: new aT(),
        renren: new aA()
    };
    return {
        scrapers: Object.values(t),
        scraperMap: t
    };
}
function aC(e, t, r, n, i, o, a) {
    try {
        var s = e[o](a), l = s.value;
    } catch (e) {
        r(e);
        return;
    }
    s.done ? t(l) : Promise.resolve(l).then(n, i);
}
function aM(e) {
    return function() {
        var t = this, r = arguments;
        return new Promise(function(n, i) {
            var o = e.apply(t, r);
            function a(e) {
                aC(o, n, i, a, s, "next", e);
            }
            function s(e) {
                aC(o, n, i, a, s, "throw", e);
            }
            a(void 0);
        });
    };
}
aD().scraperMap;
let aB = aD().scraperMap, aF = r9({
    "global.content.aggregation": nk().catch(!0),
    "global.content.preserveDanmakuColor": nk().catch(!0),
    "global.content.minLikeCount": ns([
        "0",
        "10",
        "50",
        "100"
    ]).catch("0"),
    "global.content.conversion": ns([
        "original",
        "tc2sc",
        "sc2tc"
    ]).catch("original"),
    "global.mediaref.apiKey": rz().catch(""),
    "global.experimental.doubanHistory.enabled": nk().catch(!1),
    "global.experimental.doubanHistory.dbcl2": rz().catch(""),
    "global.experimental.doubanHistory.customComment": rz().catch("自豪的使用 Forward"),
    "global.experimental.doubanHistory.skipTrailer": nk().catch(!0),
    "global.experimental.doubanHistory.markAt": ns(["5m", "half", "p95", "instant"]).catch("5m"),
    "global.experimental.doubanHistory.fallbackSource": nk().catch(!0),
    "provider.renren.mode": ns([
        "default",
        "choice"
    ]).catch("default")
}).transform((e)=>({
        global: {
            content: {
                aggregation: e["global.content.aggregation"],
                conversion: e["global.content.conversion"],
                preserveDanmakuColor: e["global.content.preserveDanmakuColor"],
                minLikeCount: Number(e["global.content.minLikeCount"]) || 0
            },
            mediaRef: {
                apiKey: e["global.mediaref.apiKey"]
            },
            experimental: {
                doubanHistory: {
                    enabled: e["global.experimental.doubanHistory.enabled"],
                    dbcl2: e["global.experimental.doubanHistory.dbcl2"],
                    customComment: e["global.experimental.doubanHistory.customComment"],
                    skipTrailer: e["global.experimental.doubanHistory.skipTrailer"],
                    markAt: e["global.experimental.doubanHistory.markAt"],
                    fallbackSource: e["global.experimental.doubanHistory.fallbackSource"]
                }
            }
        },
        provider: {
            renren: {
                mode: e["provider.renren.mode"]
            }
        }
    }));
function aL(e) {
    return Object.getOwnPropertySymbols(e).filter((t)=>Object.prototype.propertyIsEnumerable.call(e, t));
}
function aZ(e) {
    return null == e ? void 0 === e ? '[object Undefined]' : '[object Null]' : Object.prototype.toString.call(e);
}
let aR = '[object Arguments]', aU = '[object Object]';
function aq() {}
function aV(e, t) {
    return function e(t, r, n, i, o, a, s) {
        let l = s(t, r, n, i, o, a);
        if (void 0 !== l) return l;
        if (typeof t == typeof r) switch(typeof t){
            case 'bigint':
            case 'string':
            case 'boolean':
            case 'symbol':
            case 'undefined':
            case 'function':
                return t === r;
            case 'number':
                return t === r || Object.is(t, r);
        }
        return function t(r, n, i, o) {
            if (Object.is(r, n)) return !0;
            let a = aZ(r), s = aZ(n);
            if (a === aR && (a = aU), s === aR && (s = aU), a !== s) return !1;
            switch(a){
                case '[object String]':
                    return r.toString() === n.toString();
                case '[object Number]':
                    {
                        let e = r.valueOf(), t = n.valueOf();
                        return e === t || Number.isNaN(e) && Number.isNaN(t);
                    }
                case '[object Boolean]':
                case '[object Date]':
                case '[object Symbol]':
                    return Object.is(r.valueOf(), n.valueOf());
                case '[object RegExp]':
                    return r.source === n.source && r.flags === n.flags;
                case '[object Function]':
                    return r === n;
            }
            let l = (i = i ?? new Map()).get(r), u = i.get(n);
            if (null != l && null != u) return l === n;
            i.set(r, n), i.set(n, r);
            try {
                switch(a){
                    case '[object Map]':
                        if (r.size !== n.size) return !1;
                        for (let [t, a] of r.entries())if (!n.has(t) || !e(a, n.get(t), t, r, n, i, o)) return !1;
                        return !0;
                    case '[object Set]':
                        {
                            if (r.size !== n.size) return !1;
                            let t = Array.from(r.values()), a = Array.from(n.values());
                            for(let s = 0; s < t.length; s++){
                                let l = t[s], u = a.findIndex((t)=>e(l, t, void 0, r, n, i, o));
                                if (-1 === u) return !1;
                                a.splice(u, 1);
                            }
                            return !0;
                        }
                    case '[object Array]':
                    case '[object Uint8Array]':
                    case '[object Uint8ClampedArray]':
                    case '[object Uint16Array]':
                    case '[object Uint32Array]':
                    case '[object BigUint64Array]':
                    case '[object Int8Array]':
                    case '[object Int16Array]':
                    case '[object Int32Array]':
                    case '[object BigInt64Array]':
                    case '[object Float32Array]':
                    case '[object Float64Array]':
                        if ('undefined' != typeof Buffer && Buffer.isBuffer(r) !== Buffer.isBuffer(n) || r.length !== n.length) return !1;
                        for(let t = 0; t < r.length; t++)if (!e(r[t], n[t], t, r, n, i, o)) return !1;
                        return !0;
                    case '[object ArrayBuffer]':
                        if (r.byteLength !== n.byteLength) return !1;
                        return t(new Uint8Array(r), new Uint8Array(n), i, o);
                    case '[object DataView]':
                        if (r.byteLength !== n.byteLength || r.byteOffset !== n.byteOffset) return !1;
                        return t(new Uint8Array(r), new Uint8Array(n), i, o);
                    case '[object Error]':
                        return r.name === n.name && r.message === n.message;
                    case aU:
                        {
                            if (!(t(r.constructor, n.constructor, i, o) || b(r) && b(n))) return !1;
                            let a = [
                                ...Object.keys(r),
                                ...aL(r)
                            ], s = [
                                ...Object.keys(n),
                                ...aL(n)
                            ];
                            if (a.length !== s.length) return !1;
                            for(let t = 0; t < a.length; t++){
                                let s = a[t], l = r[s];
                                if (!Object.hasOwn(n, s)) return !1;
                                let u = n[s];
                                if (!e(l, u, s, r, n, i, o)) return !1;
                            }
                            return !0;
                        }
                    default:
                        return !1;
                }
            } finally{
                i.delete(r), i.delete(n);
            }
        }(t, r, a, s);
    }(e, t, void 0, void 0, void 0, void 0, aq);
}
function aH(e, t, r, n, i, o, a) {
    try {
        var s = e[o](a), l = s.value;
    } catch (e) {
        r(e);
        return;
    }
    s.done ? t(l) : Promise.resolve(l).then(n, i);
}
function aW(e) {
    return function() {
        var t = this, r = arguments;
        return new Promise(function(n, i) {
            var o = e.apply(t, r);
            function a(e) {
                aH(o, n, i, a, s, "next", e);
            }
            function s(e) {
                aH(o, n, i, a, s, "throw", e);
            }
            a(void 0);
        });
    };
}
function aK(e, t, r) {
    return t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e;
}
function aG(e) {
    for(var t = 1; t < arguments.length; t++){
        var r = null != arguments[t] ? arguments[t] : {}, n = Object.keys(r);
        "function" == typeof Object.getOwnPropertySymbols && (n = n.concat(Object.getOwnPropertySymbols(r).filter(function(e) {
            return Object.getOwnPropertyDescriptor(r, e).enumerable;
        }))), n.forEach(function(t) {
            aK(e, t, r[t]);
        });
    }
    return e;
}
let aY = r9({
    url: rz(),
    name: rz().optional(),
    pubdate: rz().optional(),
    period: rz().optional()
}), aJ = (e, t)=>{
    var r;
    if (!t) return !0;
    let n = null == (r = e.match(/第\s*([0-9零〇一二两三四五六七八九十百千万萬]+)\s*季/)) ? void 0 : r[1], i = n ? io(`第${n}期`).episodeNumber : null;
    return null === i ? t <= 1 : i === t;
}, aX = (e)=>e.replace(/第\s*([0-9零〇一二两三四五六七八九十百千万萬]+)\s*季/g, (e, t)=>{
        var r, n;
        return null != (n = null == (r = io(`第${t}期`).episodeNumber) ? void 0 : r.toString()) ? n : t;
    }).replace(/[\s·:：,，。！？!?.、\-—_]/g, ""), aQ = (e)=>{
    let t = nN()(e, !0), r = t.pathname.match(/^\/x\/cover\/([^/]+)\/([^/.]+)\.html$/);
    if (r) return {
        cid: r[1],
        vid: r[2]
    };
    let n = t.pathname.match(/^\/x\/cover\/([^/.]+)\.html$/);
    if (n) return {
        cid: n[1]
    };
    let { cid: i, vid: o } = t.query;
    return i ? aG({
        cid: i
    }, o ? {
        vid: o
    } : {}) : null;
}, a0 = (e)=>{
    var t;
    let r = nN()(e, !0), n = r.query.showid || r.query.showId || r.query.s, i = r.query.vid || (null == (t = r.pathname.match(/^\/v_show\/id_(.+)\.html$/)) ? void 0 : t[1]);
    return n || i ? aG({}, n ? {
        showId: n
    } : {}, i ? {
        vid: i
    } : {}) : null;
}, a1 = (e)=>{
    let t = nN()(e, !0), r = t.pathname.match(/^\/b\/([^/]+)\/([^/.]+)\.html$/);
    if (r) return {
        dramaId: r[1],
        videoId: r[2]
    };
    let n = t.pathname.match(/^\/h\/([^/.]+)\.html$/);
    return n ? {
        dramaId: n[1]
    } : null;
}, a2 = (e, t, r = {})=>{
    var n, i, o, a;
    if ("string" == typeof e) return (void 0 !== t || (null == (i = r.episodeName) ? void 0 : i.trim()) || ii(r.airDate)) && ((e)=>{
        let t = aQ(e);
        if (null == t ? void 0 : t.vid) return !0;
        let r = a0(e);
        if (null == r ? void 0 : r.vid) return !0;
        let n = a1(e);
        return !!n && "videoId" in n || /^\/v_[^/]+(?:\.html|\/|$)/.test(nN()(e).pathname);
    })(e) ? void 0 : e;
    if (!(null == e ? void 0 : e.length)) return;
    let s = io(null != (o = r.episodeName) ? o : ""), l = ii(r.airDate), u = null != (a = s.episodeNumber) ? a : t, c = !1, d = e.map((e, t)=>{
        var r, n, i, o;
        return i = aG({}, e), o = o = {
            index: t,
            identity: io(null != (r = e.name) ? r : ""),
            airDate: ii(null != (n = e.pubdate) ? n : e.period)
        }, Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(o)) : (function(e, t) {
            var r = Object.keys(e);
            if (Object.getOwnPropertySymbols) {
                var n = Object.getOwnPropertySymbols(e);
                r.push.apply(r, n);
            }
            return r;
        })(Object(o)).forEach(function(e) {
            Object.defineProperty(i, e, Object.getOwnPropertyDescriptor(o, e));
        }), i;
    }).filter((e)=>"preview" !== e.identity.edition);
    if (d.length) {
        if (void 0 !== u) {
            let e = d.filter((e)=>e.identity.episodeNumber === u);
            if (e.length) d = e, c = !0;
            else if (null !== s.episodeNumber || d.some((e)=>null !== e.identity.episodeNumber) || !l) return;
        }
        if ("main" !== s.edition) {
            let e = d.filter((e)=>e.identity.edition === s.edition);
            if (!e.length) return;
            d = e;
        } else {
            let e = d.filter((e)=>"main" === e.identity.edition);
            if (!e.length) return;
            d = e;
        }
        if ("whole" !== s.part) {
            let e = d.filter((e)=>e.identity.part === s.part);
            if (!e.length) return;
            d = e;
        } else {
            let e = d.filter((e)=>"whole" === e.identity.part);
            e.length && (d = e);
        }
        if (r.requireAirDate || l && null === s.episodeNumber && !c) {
            if (!l) return;
            let e = d.filter((e)=>e.airDate === l);
            if (!e.length) return;
            d = e;
        }
        return null == (n = d.sort((e, t)=>e.index - t.index)[0]) ? void 0 : n.url;
    }
}, a3 = r9({
    data: r9({
        list: r8(aY),
        total: nL().optional().default(0)
    })
}).transform((e)=>e.data), a4 = r9({
    data: r9({
        longData: nr([
            r9({
                rows: r8(r4().transform((e)=>{
                    var t;
                    return null != (t = r9({
                        cat_id: ns([
                            "1",
                            "2",
                            "3",
                            "4"
                        ]),
                        id: rz(),
                        en_id: rz(),
                        cat_name: rz(),
                        titleTxt: rz(),
                        year: rz().optional(),
                        playlinks_total: no(rz(), nL()).optional(),
                        playlinks: no(rz(), nr([
                            rz(),
                            r8(aY)
                        ])).optional()
                    }).safeParse(e).data) ? t : null;
                })).transform((e)=>iy(e))
            }),
            r8(r4()).transform(()=>({
                    rows: []
                }))
        ])
    })
}).transform((e)=>e.data.longData.rows);
class a6 {
    selectVarietyUrl(e, t, r, n) {
        return aW(function*() {
            var i, o, a, s, l, u, c;
            let d = null == (i = e.playlinks) ? void 0 : i[t], h = a2(d, r, n);
            if (h || "3" !== e.cat_id) return h;
            let f = null == (o = e.playlinks_total) ? void 0 : o[t];
            if (!f && void 0 === d) return;
            let p = Math.min(null != f ? f : 20, 100);
            for(let i = 0; i < p; i += 20){
                let o = yield this.fetch.get(`${this.BASE_API}/episodeszongyi`, {
                    params: {
                        entid: e.id,
                        site: t,
                        y: null != (l = e.year) ? l : "",
                        count: 20,
                        offset: i
                    },
                    schema: a3,
                    cache: {
                        cacheKey: `360:variety:${e.id}:${t}:${null != (u = e.year) ? u : ""}:${i}`,
                        ttl: 7200000
                    }
                }), d = null != (c = null == (a = o.data) ? void 0 : a.list) ? c : [], h = a2(d, r, n);
                if (h) return h;
                if ((null == (s = o.data) ? void 0 : s.total) && (p = Math.min(o.data.total, 100)), !d.length || i + 20 >= p) break;
            }
        }).call(this);
    }
    getEpisodeParams(e) {
        return aW(function*() {
            let { success: t, data: r, error: n } = nR.safeParse(e);
            if (!t) return this.logger.error("搜索参数无效，错误：", ea(n)), [];
            let { seriesName: i, season: o, type: a, episode: s } = r;
            if (!i) return [];
            let l = [];
            for (let e of ((e, t, r, n)=>{
                var i;
                let o = [
                    {
                        keyword: `${e} ${t && t > 1 ? t : ""}`.trim()
                    }
                ];
                if (null === io(null != n ? n : "").episodeNumber) return o;
                let a = null == (i = ii(r)) ? void 0 : i.slice(0, 4), s = e.replace(/[\s·:：,，。！？!?.、\-—_]/g, "");
                if (!a || s.length < 2) return o;
                for (let e of [
                    s.slice(-3),
                    s.slice(-2)
                ]){
                    if (e.length < 2) continue;
                    let t = `${e} ${a}`;
                    o.some((e)=>e.keyword === t) || o.push({
                        keyword: t,
                        fallbackToken: e,
                        year: a
                    });
                }
                return o;
            })(i, o, r.airDate, r.episodeName)){
                var u, c, d;
                let t = yield this.fetch.get(`${this.BASE_API}/index`, {
                    params: {
                        force_v: "1",
                        kw: e.keyword,
                        from: "",
                        pageno: "1",
                        v_ap: "1",
                        tab: "all"
                    },
                    schema: a4
                });
                if (!(null == (u = t.data) ? void 0 : u.length)) continue;
                let n = {
                    episodeName: r.episodeName,
                    airDate: r.airDate,
                    requireAirDate: !!e.fallbackToken
                };
                for (let u of t.data){
                    if ("movie" === a && "1" !== u.cat_id) {
                        this.logger.warn("电影搜索结果中包含电视剧，跳过");
                        continue;
                    }
                    if ("tv" === a && "1" === u.cat_id) {
                        this.logger.warn("电视剧搜索结果中包含电影，跳过");
                        continue;
                    }
                    if (e.fallbackToken) {
                        if ("3" !== u.cat_id || u.year !== e.year || !u.titleTxt.includes(e.fallbackToken)) {
                            this.logger.warn("综艺改名候选缺少标题关键词或播出年份证据，跳过");
                            continue;
                        }
                    } else {
                        let e = aX(u.titleTxt) === aX(i);
                        if (!e && !u.titleTxt.includes(i)) {
                            this.logger.warn("搜索结果中包含的剧集标题与搜索关键词不匹配，跳过");
                            continue;
                        }
                        if (!aJ(u.titleTxt, o) && (!e || void 0 !== o && o > 1)) {
                            this.logger.warn("搜索结果中的季数与请求不匹配，跳过");
                            continue;
                        }
                    }
                    if (!u.playlinks) {
                        this.logger.warn("搜索结果中包含的剧集没有播放链接，跳过");
                        continue;
                    }
                    let t = yield this.selectVarietyUrl(u, "qq", s, n);
                    if (t) {
                        let e = aQ(t);
                        e && l.push({
                            provider: "tencent",
                            idString: se.scraperMap.tencent.generateIdString(e),
                            episodeNumber: s,
                            episodeName: r.episodeName,
                            airDate: r.airDate
                        });
                    }
                    let h = yield this.selectVarietyUrl(u, "youku", s, n);
                    if (h) {
                        let e = a0(h);
                        e && l.push({
                            provider: "youku",
                            idString: se.scraperMap.youku.generateIdString(e),
                            episodeNumber: s,
                            episodeName: r.episodeName,
                            airDate: r.airDate
                        });
                    }
                    let f = yield this.selectVarietyUrl(u, "qiyi", s, n);
                    if (f) {
                        let e = null == (c = f.match(/\/v_([^/]+?)(\/|.html|$)/)) ? void 0 : c[1], t = e ? se.scraperMap.iqiyi.videoIdToEntityId(e) : void 0;
                        t && l.push({
                            provider: "iqiyi",
                            idString: se.scraperMap.iqiyi.generateIdString({
                                entityId: t,
                                episodeId: t
                            }),
                            episodeNumber: s,
                            episodeName: r.episodeName,
                            airDate: r.airDate
                        });
                    }
                    let p = yield this.selectVarietyUrl(u, "bilibili1", s, n);
                    if (p) {
                        let e = null == (d = (yield this.fetch.get(p, {
                            cache: p
                        })).data.match(/"season_id":(\d+)/)) ? void 0 : d[1];
                        e && l.push({
                            provider: "bilibili",
                            idString: se.scraperMap.bilibili.generateIdString({
                                seasonId: e
                            }),
                            episodeNumber: s,
                            episodeName: r.episodeName,
                            airDate: r.airDate
                        });
                    }
                    let m = yield this.selectVarietyUrl(u, "imgo", s, n);
                    if (m) {
                        let e = a1(m);
                        e && l.push({
                            provider: "mgtv",
                            idString: se.scraperMap.mgtv.generateIdString(e),
                            episodeNumber: s,
                            episodeName: r.episodeName,
                            airDate: r.airDate
                        });
                    }
                }
                if (l.length) break;
            }
            return l;
        }).call(this);
    }
    constructor(){
        aK(this, "logger", new nj("360")), aK(this, "fetch", new eh()), aK(this, "BASE_API", "https://api.so.360kan.com");
    }
}
function a5(e, t, r, n, i, o, a) {
    try {
        var s = e[o](a), l = s.value;
    } catch (e) {
        r(e);
        return;
    }
    s.done ? t(l) : Promise.resolve(l).then(n, i);
}
function a8(e) {
    return function() {
        var t = this, r = arguments;
        return new Promise(function(n, i) {
            var o = e.apply(t, r);
            function a(e) {
                a5(o, n, i, a, s, "next", e);
            }
            function s(e) {
                a5(o, n, i, a, s, "throw", e);
            }
            a(void 0);
        });
    };
}
function a7(e, t, r) {
    return t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e;
}
function a9(e) {
    for(var t = 1; t < arguments.length; t++){
        var r = null != arguments[t] ? arguments[t] : {}, n = Object.keys(r);
        "function" == typeof Object.getOwnPropertySymbols && (n = n.concat(Object.getOwnPropertySymbols(r).filter(function(e) {
            return Object.getOwnPropertyDescriptor(r, e).enumerable;
        }))), n.forEach(function(t) {
            a7(e, t, r[t]);
        });
    }
    return e;
}
function ccMrStatus(e) {
    if ("number" == typeof e) return 3 === e ? "delisted" : 2 === e ? "seed_unconfirmed" : "confirmed";
    let t = String(null != e ? e : "").toUpperCase();
    return t.indexOf("DELISTED") >= 0 ? "delisted" : t.indexOf("SEED_UNCONFIRMED") >= 0 ? "seed_unconfirmed" : "confirmed";
}
function ccMrDoc(e) {
    let t = null == e ? void 0 : e.document;
    if (!t) return null;
    let r = t.media || {};
    return {
        baseline: null != r.baseline ? r.baseline : null,
        variants: (t.variants || []).map((e)=>({
                id: e.id,
                namespace: e.namespace,
                isDefault: !0 === e.isDefault
            })),
        associations: (t.associations || []).map((e)=>({
                id: e.id,
                namespace: e.namespace,
                nativeId: e.nativeId,
                variantId: null != e.variantId ? e.variantId : null,
                status: ccMrStatus(e.status),
                needsReview: !0 === e.needsReview,
                unconfirmed: !0 === e.unconfirmed,
                segments: (e.segments || []).map((e)=>({
                        season: Number(e.season),
                        episodeStart: Number(e.episodeStart),
                        episodeEnd: null == e.episodeEnd ? null : Number(e.episodeEnd),
                        targetEpisodeStart: Number(e.targetEpisodeStart),
                        baseline: e.baseline,
                        nonLinear: !0 === e.nonLinear,
                        needsReview: !0 === e.needsReview
                    }))
            }))
    };
}
function ccMrResolve(e, t, r) {
    let n = null;
    for (let i of e.variants) if (i.namespace === t && i.isDefault) {
        n = i;
        break;
    }
    if (!n) return null;
    let i = e.associations.filter((e)=>e.namespace === t && e.variantId === n.id && "delisted" !== e.status && "confirmed" === e.status && !e.unconfirmed);
    if (!i.length) return null;
    let o = i.filter((e)=>!e.segments.length), a = i.filter((e)=>e.segments.length);
    if (a.length && void 0 !== r.season && void 0 !== r.episode) for (let s of a) for (let l of s.segments) {
        if (l.season !== r.season || r.episode < l.episodeStart || null !== l.episodeEnd && r.episode > l.episodeEnd) continue;
        if (l.needsReview || s.needsReview || null === e.baseline || l.baseline !== e.baseline) return null;
        if (l.nonLinear) return null;
        return {
            nativeId: s.nativeId,
            episodeNumber: l.targetEpisodeStart + (r.episode - l.episodeStart)
        };
    }
    return o.length ? {
        nativeId: o[0].nativeId,
        episodeNumber: void 0 === r.episode ? void 0 : r.episode
    } : null;
}
function ccMrIdFields(e, t) {
    return "tencent" === e ? {
        cid: t
    } : "youku" === e ? {
        showId: t
    } : "iqiyi" === e ? {
        entityId: t
    } : "bilibili" === e ? {
        seasonId: String(t).replace(/^ss/i, "")
    } : {
        dramaId: t
    };
}
function ccMediaRef(e) {
    return sm(function*() {
        let t = e && e.apiKey;
        if (!t || null == e.doubanId || "" === String(e.doubanId)) return [];
        if (yield nE.get("mediaref:down")) return [];
        let r = "tv" === e.type, n = r && null != e.season ? Number(e.season) : null, i = r && null !== n, o = void 0 === e.episode ? void 0 : Number(e.episode);
        let a = {
            ref: {
                douban: String(e.doubanId)
            }
        };
        i && (a.season = n), a.namespaceGroup = "NAMESPACE_GROUP_PLATFORM";
        let s;
        try {
            let l = yield new eh().post("https://api.mediaref.org/mediaref.v1.MediaService/GetMedia", a, {
                headers: {
                    "Content-Type": "application/json",
                    "X-API-Key": t
                },
                timeout: 3,
                successStatus: [
                    200
                ],
                cache: {
                    cacheKey: "mediaref:douban:" + e.doubanId + ":" + (i ? n : "-"),
                    ttl: 86400000
                }
            });
            s = ccMrDoc(null == l ? void 0 : l.data);
        } catch (x) {
            try {
                yield nE.set("mediaref:down", "1", {
                    ttl: 600000
                });
            } catch (x2) {}
            return console.error("[MediaRef] 查询失败，10 分钟内不再重试", x instanceof Error ? x.message : x), [];
        }
        if (!s) return [];
        let u = {
            season: i ? n : void 0,
            episode: o
        }, d = [];
        for (let l of [
            "tencent",
            "youku",
            "iqiyi",
            "bilibili",
            "mgtv"
        ]) {
            let c = ccMrResolve(s, l, u);
            if (!c) continue;
            try {
                let p = se.scraperMap[l].generateIdString(ccMrIdFields(l, c.nativeId));
                d.push(void 0 === c.episodeNumber ? {
                    provider: l,
                    idString: p
                } : {
                    provider: l,
                    idString: p,
                    episodeNumber: c.episodeNumber
                });
            } catch (x) {}
        }
        return d;
    })();
}
let se = new class {
    get conversionConverter() {
        return null;
    }
    get scraperMap() {
        return this._scraperMap;
    }
    getSegmentsByProvider(e, t) {
        return a8(function*() {
            var r, n;
            let i = this.scraperMap[e];
            if (!i) return [];
            let o = yield i.getSegments(t);
            return r = [
                "startTime"
            ], n = [
                'asc'
            ], o = o.slice().sort((e, t)=>{
                let i = n.length;
                for(let o = 0; o < r.length; o++){
                    let a = i > o ? n[o] : n[i - 1], s = r[o], l = 'function' == typeof s, u = l ? s(e) : e[s], c = l ? s(t) : t[s], d = u < c ? 'asc' === a ? -1 : 1 : u > c ? 'asc' === a ? 1 : -1 : 0;
                    if (0 !== d) return d;
                }
                return 0;
            });
        }).call(this);
    }
    findSegmentAtTime(e, t) {
        var r;
        if (!e.length) return null;
        let n = 0, i = e.length - 1;
        for(; n <= i;){
            let r = n + i >> 1;
            e[r].startTime <= t ? n = r + 1 : i = r - 1;
        }
        let o = i;
        return o < 0 ? null : null != (r = e[o]) ? r : null;
    }
    getSegmentWithTime(e = 0, ...t) {
        return a8(function*() {
            let r = this.conversionConverter, n = t.map(({ provider: t, idString: r })=>a8(function*() {
                    try {
                        let n = yield this.getSegmentsByProvider(t, r);
                        if (!n.length) return null;
                        let i = this.findSegmentAtTime(n, e);
                        if (!i) return null;
                        let o = this.scraperMap[t];
                        if (!o) return null;
                        let a = yield o.getComments(r, i.segmentId);
                        if (!(null == a ? void 0 : a.length)) return null;
                        return {
                            provider: t,
                            comments: a
                        };
                    } catch (e) {
                        return null;
                    }
                }).call(this)), i = yield Promise.all(n), o = new Map();
            for (let e of i){
                var a, s;
                if (null == e || null == (a = e.comments) ? void 0 : a.length) for (let t of e.comments){
                    if (!t) continue;
                    let r = "";
                    r = this.globalParams.global.content.aggregation ? [
                        t.mode,
                        t.color,
                        t.content
                    ].join("___") : null != (s = t.id) ? s : Math.random().toString();
                    let d = Math.max(0, Number(t.likeCount) || 0), n = o.get(r);
                    n ? (t.timestamp < n.item.timestamp && (n.item = t), n.count += 1, n.likeCount = Math.max(n.likeCount, d)) : o.set(r, {
                        item: t,
                        count: 1,
                        likeCount: d,
                        provider: e.provider
                    });
                }
            }
            let l = [];
            return o.forEach(({ item: e, count: t, likeCount: s, provider: n })=>{
                let i = t > 1 ? `${e.content} × ${t}` : e.content, u = this.globalParams.global.content || {};
                s > 0 && u.minLikeCount > 0 && s >= u.minLikeCount && (i = `${i} ${s >= 1e4 ? "♡" + Number((s / 1e4).toFixed(1)) + "万" : "♡" + s}`);
                r && (i = r(i)), l.push({
                    cid: e.id,
                    p: `${e.timestamp.toFixed(2)},${e.mode},${!1 === u.preserveDanmakuColor ? nH : e.color},[${n}]`,
                    m: i
                });
            }), l;
        }).call(this);
    }
    getDanmuWithSegmentTimeByVideoId(e, t) {
        let r = e.split(",").map((e)=>{
            let [t, r] = e.split(":");
            return {
                provider: t,
                idString: r
            };
        });
        return this.getSegmentWithTime(t, ...r);
    }
    getEpisodes(...e) {
        return a8(function*() {
            let t = [];
            for (let { provider: r, idString: n, episodeNumber: i, episodeName: o, airDate: a } of function(e, t) {
                let r = [];
                for(let n = 0; n < e.length; n++){
                    let i = e[n];
                    r.every((e)=>!t(e, i)) && r.push(i);
                }
                return r;
            }(e, aV)){
                let e = this.scraperMap[r];
                e && t.push(e.getEpisodes(n, i, {
                    episodeName: o,
                    airDate: a
                }).catch((e)=>(console.error(e), [])));
            }
            return (yield Promise.all(t).catch((e)=>(console.error(e), []))).flat().map((e)=>{
                var t, r;
                return t = a9({}, e), r = r = {
                    episodeId: `${e.provider}:${e.episodeId}`
                }, Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : (function(e, t) {
                    var r = Object.keys(e);
                    if (Object.getOwnPropertySymbols) {
                        var n = Object.getOwnPropertySymbols(e);
                        r.push.apply(r, n);
                    }
                    return r;
                })(Object(r)).forEach(function(e) {
                    Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e));
                }), t;
            });
        }).call(this);
    }
    getEpisodeNumber(e, t) {
        if ("tv" === e && t) return parseInt(t, 10);
    }
    getDetailWithAnimeId(e, t, r) {
        return a8(function*(e, t, r, n = {}) {
            let [i, o] = e.split(":");
            return yield this.getEpisodes(a9({
                provider: i,
                idString: o,
                episodeNumber: this.getEpisodeNumber(t, r)
            }, n));
        }).apply(this, arguments);
    }
    getEpisodeParams(e) {
        return a8(function*() {
            let t = [];
            for (let r of this.scrapers)r.search && t.push(r.search(e).catch((e)=>(console.error(e), [])));
            let r = (yield Promise.all(t)).flat(), n = this.getEpisodeNumber(e.type, e.episode), i = [];
            for (let t of r)try {
                let r = this.scraperMap[t.provider];
                if (!r) continue;
                let o = r.generateIdString({
                    dramaId: t.dramaId
                });
                i.push({
                    provider: t.provider,
                    idString: o,
                    episodeNumber: n,
                    episodeName: e.episodeName,
                    airDate: e.airDate
                });
            } catch (e) {}
            try {
                if ("true" === e.qihooSearch) {
                    let t = new a6(), r = yield t.getEpisodeParams(e);
                    i.push(...r);
                }
            } catch (e) {}
            return i;
        }).call(this);
    }
    setGlobalParams(e) {
        let { success: t, data: r } = aF.safeParse(e);
        return t && (this.globalParams = r, this.scrapers.forEach((e)=>{
            e.providerConfig = r.provider;
        })), r;
    }
    constructor(){
        a7(this, "scrapers", []), a7(this, "globalParams", {}), a7(this, "_scraperMap", void 0);
        let e = aD();
        this.scrapers = e.scrapers, this._scraperMap = e.scraperMap;
    }
}();
function st(e, t, r, n, i, o, a) {
    try {
        var s = e[o](a), l = s.value;
    } catch (e) {
        r(e);
        return;
    }
    s.done ? t(l) : Promise.resolve(l).then(n, i);
}
function sr(e) {
    return function() {
        var t = this, r = arguments;
        return new Promise(function(n, i) {
            var o = e.apply(t, r);
            function a(e) {
                st(o, n, i, a, s, "next", e);
            }
            function s(e) {
                st(o, n, i, a, s, "throw", e);
            }
            a(void 0);
        });
    };
}
let sn = r9({
    season: nL().optional().default(1),
    pageSize: nL().optional().default(20),
    pageToken: rz().optional()
}), si = "https://api.imdbapi.dev";
class so {
    getImdbEpisodes(e, t) {
        return sr(function*() {
            let { season: r, pageSize: n, pageToken: i } = sn.parse(null != t ? t : {});
            return (yield this.fetch.get(`${si}/titles/${e}/episodes`, {
                params: {
                    season: r,
                    pageSize: n,
                    pageToken: i
                },
                cache: {
                    cacheKey: [
                        "imdb",
                        "episodes",
                        e,
                        r,
                        n,
                        i
                    ].filter(Boolean).join(":")
                },
                successStatus: [
                    200
                ],
                schema: r9({
                    episodes: r8(r9({
                        id: rz(),
                        title: rz().optional(),
                        episodeNumber: rJ().optional()
                    })),
                    totalCount: rJ(),
                    nextPageToken: rz().optional()
                })
            })).data;
        }).call(this);
    }
    getImdbSeasons(e) {
        return sr(function*() {
            return (yield this.fetch.get(`${si}/titles/${e}/seasons`, {
                cache: {
                    cacheKey: [
                        "imdb:seasons",
                        e
                    ].join(":")
                },
                schema: r9({
                    seasons: r8(r9({
                        season: rz(),
                        episodeCount: rJ().optional()
                    }))
                })
            })).data;
        }).call(this);
    }
    constructor(){
        var e, t;
        e = "fetch", t = new eh(), e in this ? Object.defineProperty(this, e, {
            value: t,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : this[e] = t;
    }
}
function sa(e, t, r, n, i, o, a) {
    try {
        var s = e[o](a), l = s.value;
    } catch (e) {
        r(e);
        return;
    }
    s.done ? t(l) : Promise.resolve(l).then(n, i);
}
class ss {
    getExternalIds(e, t) {
        var r;
        return (r = function*() {
            let r = null, n = `tmdb:${e}:${t}:external_ids`, i = yield nE.getJson(n);
            return i ? r = i : (r = yield Widget.tmdb.get(`/${e}/${t}/external_ids`), nE.setJson(n, r, {
                ttl: 604800000
            })), r;
        }, function() {
            var e = this, t = arguments;
            return new Promise(function(n, i) {
                var o = r.apply(e, t);
                function a(e) {
                    sa(o, n, i, a, s, "next", e);
                }
                function s(e) {
                    sa(o, n, i, a, s, "throw", e);
                }
                a(void 0);
            });
        })();
    }
}
function sl(e, t, r, n, i, o, a) {
    try {
        var s = e[o](a), l = s.value;
    } catch (e) {
        r(e);
        return;
    }
    s.done ? t(l) : Promise.resolve(l).then(n, i);
}
function su(e) {
    return function() {
        var t = this, r = arguments;
        return new Promise(function(n, i) {
            var o = e.apply(t, r);
            function a(e) {
                sl(o, n, i, a, s, "next", e);
            }
            function s(e) {
                sl(o, n, i, a, s, "throw", e);
            }
            a(void 0);
        });
    };
}
function sc(e, t, r) {
    return t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e;
}
class sd {
    getDoubanInfoByImdbId(e, t) {
        return su(function*() {
            var r, n, i, o, a, s;
            let l = e;
            if (t && "1" !== t.toString()) {
                let r = yield this.imdbMatcher.getImdbSeasons(e);
                if (!r || parseInt(t.toString(), 10) > r.seasons.length) return null;
                let n = yield this.imdbMatcher.getImdbEpisodes(e, {
                    season: t
                });
                l = null != (a = null == n || null == (o = n.episodes.find((e)=>1 === e.episodeNumber)) ? void 0 : o.id) ? a : "";
            }
            l || (l = e), this.logger.info("通过 imdb id 获取豆瓣信息", l);
            let u = yield this.fetch.post(`https://api.douban.com/v2/movie/imdb/${l}`, {
                apikey: this.DOUBAN_API_KEY
            }, {
                headers: {
                    "Content-Type": "application/json"
                },
                schema: r9({
                    id: rz(),
                    title: rz().optional()
                }),
                cache: {
                    cacheKey: `douban:imdb:${l}`,
                    ttl: 604800000
                }
            });
            if (200 !== u.statusCode) throw Error(`Failed to get Douban info: ${u.statusCode}, ${JSON.stringify(u.data)}`);
            let c = null == (i = u.data) || null == (n = i.id) || null == (r = n.split("/")) ? void 0 : r.pop();
            if (!c) throw Error(`Failed to extract Douban ID from response: ${null == (s = u.data) ? void 0 : s.id}`);
            return /\d+/.test(c) ? {
                doubanId: c,
                originResponse: u.data
            } : null;
        }).call(this);
    }
    getDoubanInfoByTmdbId(e, t, r) {
        return su(function*() {
            if (!t) return null;
            let n = yield this.tmdbMatcher.getExternalIds(e, t);
            return (this.logger.info("Get external ids by tmdb id", n), n.imdb_id) ? this.getDoubanInfoByImdbId(n.imdb_id, r) : null;
        }).call(this);
    }
    searchDoubanInfoByName(e) {
        return su(function*() {
            var t, r;
            return e && null != (r = null == (t = (yield this.fetch.get("https://m.douban.com/rexxar/api/v2/search", {
                params: {
                    q: e,
                    start: 0,
                    count: 20,
                    type: "movie"
                },
                headers: {
                    Referer: "https://m.douban.com/movie/",
                    "Content-Type": "application/json"
                },
                schema: r9({
                    subjects: r9({
                        items: r8(r4().transform((e)=>{
                            var t;
                            return null != (t = r9({
                                type_name: rz(),
                                target_type: rz(),
                                target_id: rz(),
                                target: r9({
                                    title: rz(),
                                    has_linewatch: r1().refine((e)=>e)
                                })
                            }).safeParse(e).data) ? t : null;
                        })).transform((e)=>iy(e))
                    })
                }),
                cache: {
                    cacheKey: [
                        "douban",
                        "search",
                        e
                    ].filter(Boolean).join(":")
                }
            })).data) ? void 0 : t.subjects.items) ? r : [];
        }).call(this);
    }
    getVideoPlatformInfoByDoubanId(e) {
        return su(function*() {
            var t, r;
            this.logger.info("获取视频平台信息", e);
            let n = yield this.fetch.get(`https://m.douban.com/rexxar/api/v2/movie/${e}?for_mobile=1`, {
                headers: {
                    Referer: `https://m.douban.com/movie/subject/${e}/?dt_dapp=1`,
                    "Content-Type": "application/json"
                },
                schema: r9({
                    is_tv: r1().optional(),
                    vendors: r8(r4().transform((e)=>{
                        let { success: t, data: r, error: n } = r9({
                            id: rz(),
                            is_ad: r1().catch(!1).refine((e)=>!e),
                            uri: rz()
                        }).safeParse(e);
                        return t ? r : (this.logger.error("解析视频平台信息失败", ea(n), e), null);
                    }))
                }),
                successStatus: [
                    200
                ],
                cache: {
                    cacheKey: `douban:${e}:info`,
                    ttl: 604800000
                }
            }), i = [];
            for (let e of null != (r = null == (t = n.data) ? void 0 : t.vendors) ? r : []){
                if (!e) continue;
                let t = yield function(e) {
                    return aM(function*() {
                        for (let t of nC){
                            let r = yield function(e, t) {
                                return aM(function*() {
                                    var r;
                                    let n;
                                    if (!nM.has(e)) return null;
                                    try {
                                        n = new URL(t);
                                    } catch (e) {
                                        return null;
                                    }
                                    return r = n, aM(function*() {
                                        let n = aB[e], i = yield n.parseProviderUrl(r);
                                        if (!i) return null;
                                        let o = n.generateIdString(i);
                                        return {
                                            id: n.parseProviderIdString(o),
                                            idString: o,
                                            url: t
                                        };
                                    })();
                                })();
                            }(t, e);
                            if (r) return function(e) {
                                for(var t = 1; t < arguments.length; t++){
                                    var r = null != arguments[t] ? arguments[t] : {}, n = Object.keys(r);
                                    "function" == typeof Object.getOwnPropertySymbols && (n = n.concat(Object.getOwnPropertySymbols(r).filter(function(e) {
                                        return Object.getOwnPropertyDescriptor(r, e).enumerable;
                                    }))), n.forEach(function(t) {
                                        var n;
                                        n = r[t], t in e ? Object.defineProperty(e, t, {
                                            value: n,
                                            enumerable: !0,
                                            configurable: !0,
                                            writable: !0
                                        }) : e[t] = n;
                                    });
                                }
                                return e;
                            }({
                                provider: t
                            }, r);
                        }
                        return null;
                    })();
                }(e.uri), r = nN()(e.uri, !0);
                switch(e.id){
                    case "qq":
                        if ((null == t ? void 0 : t.provider) === "tencent") i.push({
                            provider: "tencent",
                            idString: se.scraperMap.tencent.generateIdString(t.id)
                        });
                        else {
                            let { cid: e, vid: t } = r.query;
                            e && i.push({
                                provider: "tencent",
                                idString: se.scraperMap.tencent.generateIdString({
                                    cid: e,
                                    vid: t
                                })
                            });
                        }
                        break;
                    case "iqiyi":
                        if ((null == t ? void 0 : t.provider) === "iqiyi") i.push({
                            provider: "iqiyi",
                            idString: se.scraperMap.iqiyi.generateIdString(t.id)
                        });
                        else {
                            let { tvid: e } = r.query;
                            e && i.push({
                                provider: "iqiyi",
                                idString: se.scraperMap.iqiyi.generateIdString({
                                    entityId: e
                                })
                            });
                        }
                        break;
                    case "youku":
                        if ((null == t ? void 0 : t.provider) === "youku") i.push({
                            provider: "youku",
                            idString: se.scraperMap.youku.generateIdString(t.id)
                        });
                        else {
                            let { showid: e, vid: t } = r.query;
                            (e || t) && i.push({
                                provider: "youku",
                                idString: se.scraperMap.youku.generateIdString({
                                    showId: e,
                                    vid: t
                                })
                            });
                        }
                        break;
                    case "bilibili":
                        if ((null == t ? void 0 : t.provider) === "bilibili") i.push({
                            provider: "bilibili",
                            idString: se.scraperMap.bilibili.generateIdString(t.id)
                        });
                        else {
                            let e = r.pathname.split("/").pop();
                            e && /\d+/.test(e) && i.push({
                                provider: "bilibili",
                                idString: se.scraperMap.bilibili.generateIdString({
                                    seasonId: e
                                })
                            });
                        }
                }
            }
            return i;
        }).call(this);
    }
    getDoubanIds(e) {
        return su(function*() {
            let t = new Set(), { tmdbId: r, type: n, seriesName: i, season: o, fuzzyMatch: a } = nR.parse(e);
            try {
                let e = yield this.getDoubanInfoByTmdbId(n, r, o);
                (null == e ? void 0 : e.doubanId) && t.add(e.doubanId);
            } catch (e) {
                this.logger.error("Error getting douban info by tmdb id", e);
            }
            if ("always" === a || "auto" === a && !t.size) try {
                let e = i;
                for (let r of (o && parseInt(o.toString(), 10) > 1 && (e += o.toString()), yield this.searchDoubanInfoByName(e)))t.add(r.target_id);
            } catch (e) {
                this.logger.error("Error searching douban info by name", e);
            }
            return Array.from(t);
        }).call(this);
    }
    getEpisodeParams(e) {
        return su(function*() {
            let t = yield this.getDoubanIds(e);
            this.logger.info("获取到豆瓣ID", t);
            let r = [];
            for (let e of t){
                let t = yield this.getVideoPlatformInfoByDoubanId(e);
                r.push(...t);
            }
            return this.logger.info("获取到视频平台信息", r), {
                doubanIds: t,
                videoPlatformInfo: r
            };
        }).call(this);
    }
    constructor(){
        sc(this, "logger", new nj("豆瓣")), sc(this, "tmdbMatcher", new ss()), sc(this, "imdbMatcher", new so()), sc(this, "fetch", new eh()), sc(this, "DOUBAN_API_KEY", "0ac44ae016490db2204ce0a042db2916");
    }
}
let sh = {}, sf = {
    91097: [
        {
            provider: "bilibili",
            idString: "seasonId=22088",
            season: 1,
            epOffset: 0
        },
        {
            provider: "bilibili",
            idString: "seasonId=46585",
            season: 2,
            epOffset: 0
        }
    ],
    95479: [
        {
            provider: "bilibili",
            idString: "seasonId=34430",
            season: 1,
            epRange: [
                1,
                24
            ],
            epOffset: 0
        },
        {
            provider: "bilibili",
            idString: "seasonId=45574",
            season: 1,
            epRange: [
                25,
                47
            ],
            epOffset: -24
        }
    ],
    97199: [
        {
            provider: "mgtv",
            idString: "dramaId=860862",
            season: 6,
            epOffset: 0
        }
    ],
    229192: [
        {
            provider: "youku",
            idString: "showId=adaec02f09f9469ab8d8&vid=XNTk3MzA5NzgzMg%3D%3D",
            season: 1,
            epOffset: 0
        }
    ],
    259231: [
        {
            provider: "tencent",
            idString: "cid=mzc002000iis17y&vid=p4102xxtrs4",
            season: 2,
            epOffset: 0
        }
    ],
    282136: [
        {
            provider: "bilibili",
            idString: "seasonId=45962",
            season: 1,
            epOffset: 0
        }
    ],
    282158: [
        {
            provider: "iqiyi",
            idString: "entityId=2349242958520400",
            season: 1,
            epOffset: 0
        }
    ]
};
var __ccDiagLog = [];
function ccDiag(msg) {
    if (__ccDiagLog.length < 12) __ccDiagLog.push(String(msg));
}
// 「标记时机」：播放位置到哪算“看过/在看”
function ccMarkLabel(mode) {
    return "half" === mode ? "播放过半" : "p95" === mode ? "播放到 95%" : "播放 5 分钟";
}
function ccDiagEnabled(e) {
    return "true" === ccParam(e, "global.debug");
}
function ccDiagWrap(res, e) {
    if (!ccDiagEnabled(e)) return res;
    var line = "[诊断] " + (__ccDiagLog.length ? __ccDiagLog.join(" | ") : "未进入豆瓣分支");
    var out = Object.assign({}, res || {});
    out.animes = (out.animes || []).concat([{
        animeId: "cc-diag",
        animeTitle: line
    }]);
    return out;
}
function ccParam(e, k) {
    let v = e && null != e[k] ? e[k] : "";
    return v.toString().trim();
}
function ccNormalizeHost(h) {
    var s = (h || "").trim().replace(/\/+$/, "");
    if (!s) return "";
    if (!/^https?:\/\//i.test(s)) s = "https://" + s;
    var m = /^(https?:\/\/[^\/?#]+)(\/[^?#]*)?$/i.exec(s);
    if (!m) return "";
    var origin = m[1], path = m[2] || "";
    if (!path || "/" === path) path = "/cookiecloud";
    return origin + path;
}
function ccPickDbcl2(payload) {
    var data = payload && payload.cookie_data ? payload.cookie_data : payload;
    if (!data || "object" != typeof data) return "";
    var keys = Object.keys(data), i, j, list;
    for (i = 0; i < keys.length; i++) {
        if (keys[i].toLowerCase().indexOf("douban") < 0) continue;
        list = data[keys[i]];
        if (!Array.isArray(list)) continue;
        for (j = 0; j < list.length; j++) if (list[j] && "dbcl2" === list[j].name && list[j].value) return list[j].value.toString();
    }
    for (i = 0; i < keys.length; i++) {
        list = data[keys[i]];
        if (!Array.isArray(list)) continue;
        for (j = 0; j < list.length; j++) if (list[j] && "dbcl2" === list[j].name && list[j].value) return list[j].value.toString();
    }
    return "";
}
function ccDecryptLegacy(encrypted, uuid, password) {
    var pass = iS(uuid + "-" + password).toString().slice(0, 16);
    var plain = o6.decrypt(encrypted, pass).toString(o5);
    if (!plain || plain.length < 2) throw Error("CookieCloud 解密为空（UUID/密码不匹配或 crypto_type 非 legacy）");
    return JSON.parse(plain);
}
async function ccResolveDbcl2(e, logger) {
    var log = logger || console;
    if ("true" !== ccParam(e, "global.experimental.doubanHistory.cookiecloud.enabled")) return "";
    var host = ccNormalizeHost(ccParam(e, "global.experimental.doubanHistory.cookiecloud.host"));
    var uuid = ccParam(e, "global.experimental.doubanHistory.cookiecloud.uuid");
    var password = ccParam(e, "global.experimental.doubanHistory.cookiecloud.password");
    if (!host || !uuid || !password) {
        ccDiag("cc配置不全[" + (host ? "" : "host") + (uuid ? "" : ",uuid") + (password ? "" : ",pwd") + "]");
        log.warn("[CookieCloud] 地址/UUID/密码未填全，跳过自动同步 dbcl2");
        return "";
    }
    var cacheKey = "doubanHistory:cc_dbcl2|" + host + "|" + uuid;
    var cached = await nE.get(cacheKey);
    if (cached) {
        ccDiag("cc缓存命中");
        log.debug("[CookieCloud] dbcl2 命中本地缓存");
        return cached;
    }
    var res = await Widget.http.get(host + "/get/" + encodeURIComponent(uuid));
    var body = res && void 0 !== res.data ? res.data : res;
    if ("string" == typeof body) try {
        body = JSON.parse(body);
    } catch (e) {
        body = null;
    }
    if (!body || !body.encrypted) {
        ccDiag("cc空返回" + (res && res.statusCode ? ":" + res.statusCode : ""));
        log.warn("[CookieCloud] 返回为空或格式异常", res && res.statusCode);
        return "";
    }
    if (body.crypto_type && "legacy" !== body.crypto_type) log.warn("[CookieCloud] crypto_type =", body.crypto_type, "，本插件只实现了 legacy 解密");
    var dbcl2 = ccPickDbcl2(ccDecryptLegacy(body.encrypted, uuid, password));
    if (!dbcl2) {
        ccDiag("cc无dbcl2");
        log.warn("[CookieCloud] 未找到豆瓣 dbcl2（确认浏览器已登录豆瓣并同步过）");
        return "";
    }
    await nE.set(cacheKey, dbcl2, {
        ttl: 21600000
    });
    try {
        await nE.remove("doubanHistory:ck");
    } catch (e) {}
    ccDiag("cc取到dbcl2:" + dbcl2.length);
    log.info("[CookieCloud] dbcl2 同步成功，长度", dbcl2.length);
    return dbcl2;
}
function sp(e, t, r, n, i, o, a) {
    try {
        var s = e[o](a), l = s.value;
    } catch (e) {
        r(e);
        return;
    }
    s.done ? t(l) : Promise.resolve(l).then(n, i);
}
function sm(e) {
    return function() {
        var t = this, r = arguments;
        return new Promise(function(n, i) {
            var o = e.apply(t, r);
            function a(e) {
                sp(o, n, i, a, s, "next", e);
            }
            function s(e) {
                sp(o, n, i, a, s, "throw", e);
            }
            a(void 0);
        });
    };
}
function sg(e) {
    for(var t = 1; t < arguments.length; t++){
        var r = null != arguments[t] ? arguments[t] : {}, n = Object.keys(r);
        "function" == typeof Object.getOwnPropertySymbols && (n = n.concat(Object.getOwnPropertySymbols(r).filter(function(e) {
            return Object.getOwnPropertyDescriptor(r, e).enumerable;
        }))), n.forEach(function(t) {
            var n;
            n = r[t], t in e ? Object.defineProperty(e, t, {
                value: n,
                enumerable: !0,
                configurable: !0,
                writable: !0
            }) : e[t] = n;
        });
    }
    return e;
}
function sv(e, t) {
    return t = null != t ? t : {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : (function(e, t) {
        var r = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var n = Object.getOwnPropertySymbols(e);
            r.push.apply(r, n);
        }
        return r;
    })(Object(t)).forEach(function(r) {
        Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    }), e;
}
WidgetMetadata = {
    id: "zen.douban.danmu",
    title: "豆瓣弹幕",
    description: "多平台弹幕聚合 + 豆瓣书影音自动同步（CookieCloud 自动获取 dbcl2）",
    author: "Zen",
    version: "0.2.9",
    site: "https://github.com/zenmic7/zenmic.github.io/blob/ForwardWidget/danmu.js",
    requiredVersion: "0.0.2",
    globalParams: [
        {
            title: "模糊匹配",
            name: "fuzzyMatch",
            description: "是否开启模糊匹配",
            value: "auto",
            type: "enumeration",
            enumOptions: [
                {
                    title: "自动",
                    value: "auto"
                },
                {
                    title: "始终开启",
                    value: "always"
                },
                {
                    title: "始终关闭",
                    value: "never"
                }
            ]
        },
        {
            title: "360 影视搜索（实验性）",
            name: "qihooSearch",
            description: "是否开启 360 影视搜索",
            value: "false",
            type: "enumeration",
            belongTo: {
                paramName: "fuzzyMatch",
                value: [
                    "auto",
                    "always"
                ]
            },
            enumOptions: [
                {
                    title: "关闭",
                    value: "false"
                },
                {
                    title: "开启",
                    value: "true"
                }
            ]
        },
        {
            title: "未匹配到资源提示",
            name: "emptyAnimeTitle",
            description: "是否显示未匹配到资源提示",
            value: "true",
            type: "enumeration",
            enumOptions: [
                {
                    title: "开启",
                    value: "true"
                },
                {
                    title: "关闭",
                    value: "false"
                }
            ]
        },
        {
            title: "弹幕内容聚合",
            name: "global.content.aggregation",
            value: "true",
            type: "enumeration",
            enumOptions: [
                {
                    title: "开启",
                    value: "true"
                },
                {
                    title: "关闭",
                    value: "false"
                }
            ]
        },
        {
            title: "保留弹幕颜色",
            name: "global.content.preserveDanmakuColor",
            description: "关闭后，弹幕统一显示为白色",
            value: "true",
            type: "enumeration",
            enumOptions: [
                {
                    title: "开启",
                    value: "true"
                },
                {
                    title: "关闭",
                    value: "false"
                }
            ]
        },
        {
            title: "显示点赞数",
            name: "global.content.minLikeCount",
            description: "在高赞弹幕后面显示点赞数，如「内容 ♡274」；档位越高标出的越少（人人视频没有点赞数）",
            value: "0",
            type: "enumeration",
            enumOptions: [
                {
                    title: "关闭",
                    value: "0"
                },
                {
                    title: "10 赞以上（较多）",
                    value: "10"
                },
                {
                    title: "50 赞以上",
                    value: "50"
                },
                {
                    title: "100 赞以上（较少）",
                    value: "100"
                }
            ]
        },
        {
            title: "MediaRef API Key",
            name: "global.mediaref.apiKey",
            description: "留空不启用。在 mediaref.org 注册后到「API 密钥」页创建；用豆瓣编号精确匹配各平台分集，避免集数错位；查询失败会自动回退到原来的匹配",
            value: "",
            type: "input"
        },
        {
            title: `[${nZ.renren}] 弹幕模式`,
            name: "provider.renren.mode",
            description: "弹幕模式，精选弹幕相比默认弹幕质量更高",
            value: "default",
            type: "enumeration",
            enumOptions: [
                {
                    title: "默认",
                    value: "default"
                },
                {
                    title: "精选",
                    value: "choice"
                }
            ]
        },
        {
            title: "豆瓣书影音档案（实验性）",
            name: "global.experimental.doubanHistory.enabled",
            description: "是否开启自动同步豆瓣书影音档案",
            value: "true",
            type: "enumeration",
            enumOptions: [
                {
                    title: "关闭",
                    value: "false"
                },
                {
                    title: "开启",
                    value: "true"
                }
            ]
        },
        {
            title: "兜底标记源排第一（默认无弹幕）",
            name: "global.experimental.doubanHistory.fallbackSource",
            description: "始终提供「豆瓣标记（无弹幕）」并排在源列表第一位，播放默认选中它（默认就没有弹幕，想看弹幕手动切到真实源）；播满 5 分钟后写豆瓣",
            value: "true",
            type: "enumeration",
            belongTo: {
                paramName: "global.experimental.doubanHistory.enabled",
                value: [
                    "true"
                ]
            },
            enumOptions: [
                {
                    title: "开启",
                    value: "true"
                },
                {
                    title: "关闭",
                    value: "false"
                }
            ]
        },
        {
            title: "豆瓣 Cookie 中的 dbcl2 值",
            name: "global.experimental.doubanHistory.dbcl2",
            value: "",
            type: "input",
            belongTo: {
                paramName: "global.experimental.doubanHistory.enabled",
                value: [
                    "true"
                ]
            }
        },
        {
            title: "CookieCloud 自动同步 dbcl2",
            name: "global.experimental.doubanHistory.cookiecloud.enabled",
            description: "开启后自动从 CookieCloud 读取豆瓣 dbcl2，无需手工填写",
            value: "true",
            type: "enumeration",
            enumOptions: [
                {
                    title: "关闭",
                    value: "false"
                },
                {
                    title: "开启",
                    value: "true"
                }
            ],
            belongTo: {
                paramName: "global.experimental.doubanHistory.enabled",
                value: [
                    "true"
                ]
            }
        },
        {
            title: "CookieCloud 服务地址",
            name: "global.experimental.doubanHistory.cookiecloud.host",
            description: "例如 https://cc.zenmic.top/cookiecloud ；只填域名会自动补 /cookiecloud",
            value: "",
            type: "input",
            belongTo: {
                paramName: "global.experimental.doubanHistory.enabled",
                value: [
                    "true"
                ]
            }
        },
        {
            title: "CookieCloud UUID",
            name: "global.experimental.doubanHistory.cookiecloud.uuid",
            value: "",
            type: "input",
            belongTo: {
                paramName: "global.experimental.doubanHistory.enabled",
                value: [
                    "true"
                ]
            }
        },
        {
            title: "CookieCloud 密码",
            name: "global.experimental.doubanHistory.cookiecloud.password",
            description: "端到端加密密码，只在 Apple TV 本机用于解密",
            value: "",
            type: "input",
            belongTo: {
                paramName: "global.experimental.doubanHistory.enabled",
                value: [
                    "true"
                ]
            }
        },
        {
            title: "调试模式（显示豆瓣同步结果）",
            name: "global.debug",
            description: "开启后在搜索结果最后追加一行豆瓣标记链路的诊断信息",
            value: "false",
            type: "enumeration",
            enumOptions: [
                {
                    title: "关闭",
                    value: "false"
                },
                {
                    title: "开启",
                    value: "true"
                }
            ]
        },
        {
            title: "豆瓣自定义评论",
            name: "global.experimental.doubanHistory.customComment",
            value: "自豪的使用 Forward*",
            type: "input",
            belongTo: {
                paramName: "global.experimental.doubanHistory.enabled",
                value: [
                    "true"
                ]
            },
            placeholders: [
                "自豪的使用 Forward*",
                "Marked by Forward*"
            ].map((e)=>({
                    title: e,
                    value: e
                }))
        }
    ],
    modules: [
        {
            type: "danmu",
            id: "searchDanmu",
            title: "搜索弹幕",
            functionName: "searchDanmu",
            description: "搜索弹幕"
        },
        {
            type: "danmu",
            id: "getDetail",
            title: "获取详情",
            functionName: "getDetail",
            description: "获取详情"
        },
        {
            type: "danmu",
            id: "getComments",
            title: "获取弹幕",
            functionName: "getComments",
            description: "获取弹幕"
        },
        {
            type: "danmu",
            id: "getDanmuWithSegmentTime",
            title: "获取弹幕切片",
            functionName: "getComments",
            description: "获取弹幕切片"
        }
    ]
}, searchDanmu = (e)=>sm(function*() {
        let t;
        __ccDiagLog.length = 0, console.log("searchDanmu params", e);
        let r = se.setGlobalParams(e), { fuzzyMatch: n = "auto", type: i, episode: o } = e, a = (t, r = !0)=>sm(function*() {
                let n = r ? "tv" !== i ? t : t.map((e)=>sv(sg({}, e), {
                        episodeNumber: o ? parseInt(o, 10) : e.episodeNumber
                    })) : t, a = yield se.getEpisodes(...n.map((t)=>sg({}, t, e.episodeName ? {
                        episodeName: e.episodeName.toString()
                    } : {}, e.airDate ? {
                        airDate: e.airDate.toString()
                    } : {})));
                return r && "tv" === i && o && (a = a.filter((e)=>e.episodeNumber === parseInt(o, 10))), a;
            })(), s = (e)=>({
                animes: e.map((e)=>{
                    let t = `[${nZ[e.provider]}] `;
                    return e.episodeTitle && (t += e.episodeTitle), {
                        animeId: e.episodeId,
                        animeTitle: t
                    };
                })
            }), l = e.tmdbId ? Number(e.tmdbId) : NaN, u = "tv" === i && void 0 !== e.season ? Number(e.season) : null, c = Number.isInteger(l) ? (t = (({ type: e, tmdbId: t, season: r, episode: n })=>{
            if (!Number.isInteger(t) || t < 0) return null;
            let i = String(t);
            if ("movie" === e) {
                var o;
                return null != (o = sh[i]) ? o : null;
            }
            let a = sf[i];
            if (!a || null == r) return null;
            let s = a.filter((e)=>e.season === r);
            if (null == n) return s.length ? s : null;
            let l = s.flatMap((e)=>{
                var t, r;
                if (e.epRange && (n < e.epRange[0] || n > e.epRange[1])) return [];
                let i = n + e.epOffset;
                return !Number.isInteger(i) || i < 0 ? [] : [
                    (t = function(e) {
                        for(var t = 1; t < arguments.length; t++){
                            var r = null != arguments[t] ? arguments[t] : {}, n = Object.keys(r);
                            "function" == typeof Object.getOwnPropertySymbols && (n = n.concat(Object.getOwnPropertySymbols(r).filter(function(e) {
                                return Object.getOwnPropertyDescriptor(r, e).enumerable;
                            }))), n.forEach(function(t) {
                                var n;
                                n = r[t], t in e ? Object.defineProperty(e, t, {
                                    value: n,
                                    enumerable: !0,
                                    configurable: !0,
                                    writable: !0
                                }) : e[t] = n;
                            });
                        }
                        return e;
                    }({}, e), r = r = {
                        episodeNumber: i
                    }, Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : (function(e, t) {
                        var r = Object.keys(e);
                        if (Object.getOwnPropertySymbols) {
                            var n = Object.getOwnPropertySymbols(e);
                            r.push.apply(r, n);
                        }
                        return r;
                    })(Object(r)).forEach(function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e));
                    }), t)
                ];
            });
            return l.length ? l : null;
        })({
            type: i,
            tmdbId: l,
            season: u,
            episode: void 0 === o ? void 0 : Number(o)
        })) ? t.map(({ provider: e, idString: t, episodeNumber: r })=>void 0 === r ? {
                provider: e,
                idString: t
            } : {
                provider: e,
                idString: t,
                episodeNumber: r
            }) : [] : [];
        if (c.length) {
            console.log("Found local episode params", c);
            let e = yield a(c, !1);
            if (e.length) return s(e);
        }
        let d = [], ccMrHit = null, h = new sd(), { doubanIds: f, videoPlatformInfo: p } = yield h.getEpisodeParams(e);
        if (r && r.global.mediaRef && r.global.mediaRef.apiKey && f && f.length) {
            try {
                let ccMrParams = yield ccMediaRef({
                    apiKey: r.global.mediaRef.apiKey,
                    doubanId: f[0],
                    type: i,
                    season: "tv" === i ? u : null,
                    episode: void 0 === o ? void 0 : Number(o)
                });
                if (ccDiag("mr=" + ccMrParams.length), ccMrParams.length) {
                    let ccMrEps = yield a(ccMrParams, !1);
                    // 不要在这里直接 return：会绕过兜底标记源和“待确认”写入，MediaRef 命中时也得默认无弹幕
                    if (ccMrEps.length) ccMrHit = ccMrEps;
                }
            } catch (ccMrErr) {
                console.error("[MediaRef] 失败，回退豆瓣匹配", ccMrErr);
            }
        }
        d = d.concat("tv" !== i ? p : p.map((e)=>{
            if ("tencent" !== e.provider) return e;
            try {
                let { cid: t } = se.scraperMap.tencent.parseProviderIdString(e.idString);
                return sv(sg({}, e), {
                    idString: se.scraperMap.tencent.generateIdString({
                        cid: t
                    })
                });
            } catch (t) {
                return e;
            }
        }));
        try {
            ccDiag("ids=" + f.length + (f.length ? ":" + f[0] : ""));
            if (null == r ? void 0 : r.global.experimental.doubanHistory.enabled) {
                let ccDbcl2 = "";
                try {
                    ccDbcl2 = yield ccResolveDbcl2(e, console);
                } catch (ccErr) {
                    ccDiag("cc失败:" + String(ccErr && ccErr.message || ccErr).slice(0, 24));
                    console.error("[CookieCloud] 自动同步 dbcl2 失败，回退到手工配置", ccErr);
                }
                let dhCfg = Object.assign({}, r.global.experimental.doubanHistory, ccDbcl2 ? {
                    dbcl2: ccDbcl2
                } : {});
                if (dhCfg.dbcl2) {
                    // 宿主播预告/花絮时也会走弹幕入口，所以默认不在这里写状态，只记“待确认”，
                    // 真正的写入在 getComments 收到 segmentTime 达到「标记时机」阈值时做。
                    let ccTrailName = String((e && (e.episodeName || e.title)) || "");
                    let ccRt = Number(e && e.runtime) || 0;
                    let ccIsTrailer = /先导|预告|花絮|特辑|专访|访谈|解说|彩蛋|片段|抢先|超前|试看|幕后|trailer|teaser|clip|promo/i.test(ccTrailName) || ("movie" === i && ccRt > 0 && ccRt < 15) || /trailer|teaser|youtu\.be|youtube/i.test(String((e && e.link) || ""));
                    if (1 === f.length && !ccIsTrailer) {
                        yield nE.set("dh:pending", JSON.stringify({
                            type: i,
                            id: f[0],
                            name: ccTrailName.slice(0, 24),
                            tmdbId: Number(e && e.tmdbId) || 0,
                            runtime: ccRt,
                            ts: Date.now()
                        }), {
                            ttl: 21600000
                        });
                        ccDiag("待确认 " + i + "/" + f[0] + "，播放到「" + ccMarkLabel(dhCfg.markAt) + "」后标记");
                    } else if (ccIsTrailer) ccDiag("不挂牌:疑似预告 " + (ccRt ? "rt=" + ccRt + " " : "") + ccTrailName.slice(0, 12));
                    else ccDiag("跳过:豆瓣条目=" + f.length);
                } else {
                    ccDiag("无dbcl2");
                    console.warn("[豆瓣] 手工与 CookieCloud 都没有 dbcl2，跳过标记");
                }
            } else ccDiag("豆瓣同步开关未开");
        } catch (e) {
            console.error(e);
        }
        if ("always" === n && !ccMrHit) {
            let t = yield se.getEpisodeParams(e);
            d = d.concat(t);
        }
        let m = ccMrHit ? ccMrHit : (yield a(d));
        if (!m.length && "auto" === n) {
            let t = yield se.getEpisodeParams(e);
            m = yield a(t);
        }
        // 兜底：一个弹幕源都没匹配到、但豆瓣条目确定时，返回一个“伪源”，
        // 让宿主继续按段来取弹幕（拿到空数组），这样才有 segmentTime 去判断标记时机。
        let ccFbName = String((e && (e.episodeName || e.title)) || ""), ccFbRt = Number(e && e.runtime) || 0;
        let ccFbTrailer = /先导|预告|花絮|特辑|专访|访谈|解说|彩蛋|片段|抢先|超前|试看|幕后|trailer|teaser|clip|promo/i.test(ccFbName) || ("movie" === i && ccFbRt > 0 && ccFbRt < 15) || /trailer|teaser|youtu\.be|youtube/i.test(String((e && e.link) || ""));
        let ccFbCfg = r && r.global && r.global.experimental && r.global.experimental.doubanHistory;
        // 兜底标记源固定排第一位：即使匹配到弹幕源也先选中它（播放默认无弹幕）。
        // 想看弹幕就在源列表里手动切到真实源，标记仍按 segmentTime 走。
        let ccMarkOk = !!(ccFbCfg && ccFbCfg.enabled && "true" === String(ccFbCfg.fallbackSource) && 1 === f.length && !ccFbTrailer);
        let ccMarkAnime = ccMarkOk ? {
            animeId: "mark:" + i + ":" + f[0],
            animeTitle: "豆瓣标记（无弹幕）"
        } : null;
        if (ccMarkAnime) ccDiag("兜底标记源排第一 " + i + "/" + f[0] + (m.length ? "（另有 " + m.length + " 条弹幕源）" : "（无弹幕源）"));
        let ccResult = ccMarkAnime ? {
            animes: [ccMarkAnime].concat(m.length ? s(m).animes : [])
        } : !m.length && nk().catch(!0).parse(e.emptyAnimeTitle) ? {
            animes: [
                {
                    animeId: nU,
                    animeTitle: "😭 未匹配到资源"
                }
            ]
        } : s(m);
        return ccDiagWrap(ccResult, e);
    })(), getDetail = (e)=>sm(function*() {
        se.setGlobalParams(e);
        let { animeId: t, type: r, episode: n, episodeName: i, airDate: o } = e;
        // 兜底标记源：给宿主一个可选项，选中后按段取弹幕即返回空，但能拿到 segmentTime
        if ("string" == typeof t && 0 === t.indexOf("mark:")) {
            let ccM = t.split(":");
            return [
                {
                    episodeId: t,
                    episodeTitle: "豆瓣标记（无弹幕）",
                    episodeNumber: 1,
                    provider: "mark",
                    episodeType: ccM[1] || r
                }
            ];
        }
        return t && t !== nU ? se.getDetailWithAnimeId(t.toString(), r, n, sg({}, i ? {
            episodeName: i.toString()
        } : {}, o ? {
            airDate: o.toString()
        } : {})) : null;
    })(), getComments = (e)=>sm(function*() {
        se.setGlobalParams(e);
        let { animeId: t, commentId: r, segmentTime: n } = e, i = null != r ? r : t;
        if (i === nU) return null;
        let o = yield se.getDanmuWithSegmentTimeByVideoId(i.toString(), n);
        // 播放位置到「标记时机」才把“待确认”的条目写回豆瓣（位置来自弹幕切片请求的 segmentTime，单位秒）
        try {
            let ccCfg = se.setGlobalParams(e), dhG = ccCfg && ccCfg.global && ccCfg.global.experimental && ccCfg.global.experimental.doubanHistory;
            let ccSeg = Number(n) || 0, ccMode = "5m"; // 标记时机固定 5 分钟（旧配置 half/p95/instant 一律按此）
            let ccPend = dhG && dhG.enabled && ccSeg > 0 ? yield nE.get("dh:pending") : null;
            if (ccPend) {
                let ccP = JSON.parse(ccPend);
                // 片长（秒）：先宿主 runtime（分钟），再 TMDB（缓存 30 天）
                let ccDur = (Number(ccP.runtime) || Number(e && e.runtime) || 0) * 60;
                let ccTmdb = Number(ccP.tmdbId) || Number(e && e.tmdbId) || 0;
                let ccType = ccP.type || "movie";
                if ("5m" !== ccMode && ccDur <= 0 && ccTmdb && Widget.tmdb) {
                    let ccKey = "dh:rt:" + ccType + ":" + ccTmdb;
                    try {
                        let ccCachedRt = yield nE.get(ccKey);
                        if (ccCachedRt) ccDur = (Number(ccCachedRt) || 0) * 60;
                        else {
                            let ccMeta = yield Widget.tmdb.get("/" + ccType + "/" + ccTmdb, {
                                params: {
                                    language: "zh-CN"
                                }
                            }), ccMin = "tv" === ccType ? ccMeta && (ccMeta.episode_run_time && ccMeta.episode_run_time[0] || ccMeta.last_episode_to_air && ccMeta.last_episode_to_air.runtime) : ccMeta && ccMeta.runtime;
                            ccMin = Number(ccMin) || 0;
                            if (ccMin > 0) {
                                ccDur = ccMin * 60;
                                yield nE.set(ccKey, String(ccMin), {
                                    ttl: 2592000000
                                });
                            }
                        }
                    } catch (ccRtErr) {
                        ccDur = 0;
                    }
                }
                let ccNeed = ("half" === ccMode || "p95" === ccMode) && ccDur > 0 ? Math.round(ccDur * ("half" === ccMode ? 0.5 : 0.95)) : 300;
                if (ccSeg >= ccNeed) {
                    let ccDoneKey = "dh:done:" + ccP.type + ":" + ccP.id, ccDone = yield nE.get(ccDoneKey);
                    if (!ccDone) {
                        let ccDbcl2 = "";
                        try {
                            ccDbcl2 = yield ccResolveDbcl2(e, console);
                        } catch (ccE) {
                            ccDbcl2 = "";
                        }
                        let ccFinal = dhG.dbcl2 || ccDbcl2;
                        if (ccFinal) {
                            let ccD = new nD(Object.assign({}, dhG, {
                                dbcl2: ccFinal
                            }));
                            ccDiag("确认 " + Math.round(ccSeg) + "s/" + Math.round(ccNeed) + "s → 标记 " + ccP.type + "/" + ccP.id);
                            yield ccD.setStatus(ccP.type, ccP.id, "tv" === ccP.type ? "doing" : "done");
                            yield nE.set(ccDoneKey, "1", {
                                ttl: 604800000
                            });
                            yield nE.remove("dh:pending");
                        }
                    }
                }
            }
        } catch (ccErr) {
            console.log("[豆瓣] 播放确认标记失败", ccErr);
        }
        return {
            comments: o,
            count: o.length
        };
    })();
