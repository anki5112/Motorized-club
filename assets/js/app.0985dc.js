!function(e) {
    var t = {};
    function s(a) {
        if (t[a])
            return t[a].exports;
        var i = t[a] = {
            i: a,
            l: !1,
            exports: {}
        };
        return e[a].call(i.exports, i, i.exports, s),
        i.l = !0,
        i.exports
    }
    s.m = e,
    s.c = t,
    s.d = function(e, t, a) {
        s.o(e, t) || Object.defineProperty(e, t, {
            configurable: !1,
            enumerable: !0,
            get: a
        })
    }
    ,
    s.n = function(e) {
        var t = e && e.__esModule ? function() {
            return e.default
        }
        : function() {
            return e
        }
        ;
        return s.d(t, "a", t),
        t
    }
    ,
    s.o = function(e, t) {
        return Object.prototype.hasOwnProperty.call(e, t)
    }
    ,
    s.p = "/",
    s(s.s = 0)
}([function(e, t, s) {
    e.exports = s(1)
}
, function(e, t, s) {
    "use strict";
    var a = function() {
        return function(e, t) {
            if (Array.isArray(e))
                return e;
            if (Symbol.iterator in Object(e))
                return function(e, t) {
                    var s = []
                      , a = !0
                      , i = !1
                      , o = void 0;
                    try {
                        for (var n, r = e[Symbol.iterator](); !(a = (n = r.next()).done) && (s.push(n.value),
                        !t || s.length !== t); a = !0)
                            ;
                    } catch (e) {
                        i = !0,
                        o = e
                    } finally {
                        try {
                            !a && r.return && r.return()
                        } finally {
                            if (i)
                                throw o
                        }
                    }
                    return s
                }(e, t);
            throw new TypeError("Invalid attempt to destructure non-iterable instance")
        }
    }();
    function i(e, t, s) {
        return {
            targetUrl: e,
            formData: t,
            success: !1,
            errors: [],
            submitData: function() {
                var e = this
                  , t = new FormData;
                Object.entries(this.formData).forEach(function(e) {
                    var s = a(e, 2)
                      , i = s[0]
                      , o = s[1];
                    return t.append(i, o)
                }),
                fetch(this.targetUrl, {
                    method: "POST",
                    headers: {
                        Accept: "application/json"
                    },
                    body: t
                }).then(function(e) {
                    return e.json()
                }).then(function(t) {
                    t.errors ? e.errors = t.errors : (e.success = !0,
                    e.errors = [],
                    "/api/subscribe" === e.targetUrl && (window.dataLayer = window.dataLayer || [],
                    window.dataLayer.push({
                        event: "email_signup",
                        email: e.formData.email,
                        source: e.formData.source
                    })),
                    void 0 !== s && s())
                }).catch(function(t) {
                    t.response.errors ? e.errors = t.response.errors : e.errors = {
                        misc: "Oops! Something went wrong while submitting the form."
                    }
                })
            }
        }
    }
    window.createCookie = function(e, t) {
        var s = new Date;
        return s.setHours(s.getHours() + e),
        document.cookie = t + "=" + s,
        s
    }
    ,
    window.getCookie = function(e) {
        var t = ("; " + document.cookie).split("; " + e + "=");
        if (2 == t.length)
            return t.pop().split(";").shift()
    }
    ,
    window.numFormatter = function(e) {
        return e > 1e6 ? (e / 1e6).toFixed(1) + "M" : e > 999 ? (e / 1e3).toFixed(1) + "k" : e > 9 ? Math.round(e) : e.toFixed(2)
    }
    ,
    window.statementsRotator = function() {
        return {
            intervalId: null,
            selected: 0,
            columns: [{
                title: "Paid followers",
                class: "bg-red",
                path: "M6 18L18 6M6 6l12 12",
                items: [{
                    statement: "Dozens of risks",
                    image: "/assets/images/statements/dozens-of-risks.jpg"
                }, {
                    statement: "Ghost followers",
                    image: "/assets/images/statements/ghost-followers.jpg"
                }, {
                    statement: "Useless likes & comments",
                    image: "/assets/images/statements/useless-likes-and-comments.png"
                }]
            }, {
                title: "Kicksta",
                class: "bg-green",
                path: "M4.5 12.75l6 6 9-13.5",
                items: [{
                    statement: "Time-tested safety",
                    image: "/assets/images/statements/time-tested-safety.jpg"
                }, {
                    statement: "Authentic connections",
                    image: "/assets/images/statements/authentic-connections.jpg"
                }, {
                    statement: "Meaningful engagements",
                    image: "/assets/images/statements/meaningful-engagements.png"
                }]
            }],
            howToGrow: [{
                title: "Paid followers",
                class: "bg-red",
                path: "M6 18L18 6M6 6l12 12",
                items: [{
                    statement: "Dozens of risks",
                    image: "/assets/images/followerFeatures/how-to-grow/dynamic-comparison-section-visual1-left.png"
                }, {
                    statement: "Ghost followers",
                    image: "/assets/images/followerFeatures/how-to-grow/dynamic-comparison-section-visual2-left.png"
                }, {
                    statement: "Useless likes & comments",
                    image: "/assets/images/followerFeatures/how-to-grow/dynamic-comparison-section-visual3-left.png"
                }]
            }, {
                title: "Kicksta",
                class: "bg-green",
                path: "M4.5 12.75l6 6 9-13.5",
                items: [{
                    statement: "Time-tested safety",
                    image: "/assets/images/followerFeatures/how-to-grow/dynamic-comparison-section-visual3-right.png"
                }, {
                    statement: "Authentic connections",
                    image: "/assets/images/followerFeatures/how-to-grow/dynamic-comparison-section-visual3-right.png"
                }, {
                    statement: "Meaningful engagements",
                    image: "/assets/images/followerFeatures/how-to-grow/dynamic-comparison-section-visual3-right.png"
                }]
            }],
            freeFollowers: [{
                title: "Free Followers",
                class: "bg-red",
                path: "M6 18L18 6M6 6l12 12",
                items: [{
                    statement: "Instant boost but poor engagement",
                    image: "/assets/images/followerFeatures/free-followers/dynamic-comparison-section-visual1-left.png"
                }, {
                    statement: "Short-term results with minimal value",
                    image: "/assets/images/followerFeatures/free-followers/dynamic-comparison-section-visual2-left.png"
                }, {
                    statement: "Low-quality, non-relevant followers",
                    image: "/assets/images/followerFeatures/free-followers/dynamic-comparison-section-visual3-left.png"
                }]
            }, {
                title: "Organic Followers",
                class: "bg-green",
                path: "M4.5 12.75l6 6 9-13.5",
                items: [{
                    statement: "Steady, real engagement and interaction",
                    image: "/assets/images/followerFeatures/free-followers/dynamic-comparison-section-visual1-right.png"
                }, {
                    statement: "Long-term growth that builds your brand",
                    image: "/assets/images/followerFeatures/free-followers/dynamic-comparison-section-visual2-right.png"
                }, {
                    statement: "High-quality, targeted followers",
                    image: "/assets/images/followerFeatures/free-followers/dynamic-comparison-section-visual3-right.png"
                }]
            }],
            buyFollowers: [{
                title: "Buying Followers",
                class: "bg-red",
                path: "M6 18L18 6M6 6l12 12",
                items: [{
                    statement: "Instant bot followers increase",
                    image: "/assets/images/followerFeatures/buy-followers/dynamic-comparison-section-visual1-left.png"
                }, {
                    statement: "Short-term results",
                    image: "/assets/images/followerFeatures/buy-followers/dynamic-comparison-section-visual2-left.png"
                }, {
                    statement: "Low-quality, irrelevant followers",
                    image: "/assets/images/followerFeatures/buy-followers/dynamic-comparison-section-visual3-left.png"
                }]
            }, {
                title: "Organic Followers",
                class: "bg-green",
                path: "M4.5 12.75l6 6 9-13.5",
                items: [{
                    statement: "Steady growth, real followers",
                    image: "/assets/images/followerFeatures/buy-followers/dynamic-comparison-section-visual1-right.png"
                }, {
                    statement: "Long-lasting results",
                    image: "/assets/images/followerFeatures/buy-followers/dynamic-comparison-section-visual2-right.png"
                }, {
                    statement: "High-quality, targeted followers",
                    image: "/assets/images/followerFeatures/buy-followers/dynamic-comparison-section-visual3-right.png"
                }]
            }],
            organicFollowers: [{
                title: "Buying Followers",
                class: "bg-red",
                path: "M6 18L18 6M6 6l12 12",
                items: [{
                    statement: "Instant boost but low engagement",
                    image: "/assets/images/followerFeatures/dynamic-comparison-section-visual1-left.png"
                }, {
                    statement: "Short-term numbers, no lasting value",
                    image: "/assets/images/followerFeatures/dynamic-comparison-section-visual2-left.png"
                }, {
                    statement: "Low-quality, often irrelevant followers",
                    image: "/assets/images/followerFeatures/dynamic-comparison-section-visual3-left.png"
                }]
            }, {
                title: "Real Followers",
                class: "bg-green",
                path: "M4.5 12.75l6 6 9-13.5",
                items: [{
                    statement: "Steady growth, real interactions & users",
                    image: "/assets/images/followerFeatures/dynamic-comparison-section-visual1-right.png"
                }, {
                    statement: "Long-term growth and improved reach",
                    image: "/assets/images/followerFeatures/dynamic-comparison-section-visual2-right.png"
                }, {
                    statement: "High-quality, targeted followers who care",
                    image: "/assets/images/followerFeatures/dynamic-comparison-section-visual3-right.png"
                }]
            }],
            plixiComparison: [{
                title: "Market offers",
                class: "bg-red",
                path: "M6 18L18 6M6 6l12 12",
                items: [{
                    statement: "Cheap, low-quality followers",
                    image: "/assets/images/followerFeatures/plixi/dynamic-comparison-section-visual1-left.png"
                }, {
                    statement: "Exploiting Workforce",
                    image: "/assets/images/followerFeatures/plixi/dynamic-comparison-section-visual2-left.png"
                }, {
                    statement: "No automation tools",
                    image: "/assets/images/followerFeatures/plixi/dynamic-comparison-section-visual3-left.png"
                }, {
                    statement: "Unreachable support",
                    image: "/assets/images/followerFeatures/plixi/dynamic-comparison-section-visual4-left.png"
                }, {
                    statement: "Expensive prices",
                    image: "/assets/images/followerFeatures/plixi/dynamic-comparison-section-visual5-left.png"
                }]
            }, {
                title: "Kicksta offers",
                class: "bg-green",
                path: "M4.5 12.75l6 6 9-13.5",
                items: [{
                    statement: "Real, active followers",
                    image: "/assets/images/followerFeatures/plixi/dynamic-comparison-section-visual1-right.png"
                }, {
                    statement: "Automated Organic Growth",
                    image: "/assets/images/followerFeatures/plixi/dynamic-comparison-section-visual2-right.png"
                }, {
                    statement: "AI-powered targeting",
                    image: "/assets/images/followerFeatures/plixi/dynamic-comparison-section-visual3-right.png"
                }, {
                    statement: "24/7 support",
                    image: "/assets/images/followerFeatures/plixi/dynamic-comparison-section-visual4-right.png"
                }, {
                    statement: "Affordable prices",
                    image: "/assets/images/followerFeatures/plixi/dynamic-comparison-section-visual5-right.png"
                }]
            }],
            keesyComparison: [{
                title: "Keesy Offers",
                class: "bg-red",
                path: "M6 18L18 6M6 6l12 12",
                items: [{
                    statement: "Manual growth strategies",
                    image: "/assets/images/followerFeatures/keesy/dynamic-comparison-section-visual1-left.png"
                }, {
                    statement: "Limited growth features",
                    image: "/assets/images/followerFeatures/keesy/dynamic-comparison-section-visual2-left.png"
                }, {
                    statement: "No automation, hands-on campaigns",
                    image: "/assets/images/followerFeatures/keesy/dynamic-comparison-section-visual3-left.png"
                }, {
                    statement: "Expensive plans",
                    image: "/assets/images/followerFeatures/keesy/dynamic-comparison-section-visual4-left.png"
                }]
            }, {
                title: "Kicksta offers",
                class: "bg-green",
                path: "M4.5 12.75l6 6 9-13.5",
                items: [{
                    statement: "AI-powered growth",
                    image: "/assets/images/followerFeatures/keesy/dynamic-comparison-section-visual1-right.png"
                }, {
                    statement: "Retention based features",
                    image: "/assets/images/followerFeatures/keesy/dynamic-comparison-section-visual2-right.png"
                }, {
                    statement: "Fully automated growth, no manual work",
                    image: "/assets/images/followerFeatures/keesy/dynamic-comparison-section-visual3-right.png"
                }, {
                    statement: "Affordable pricing",
                    image: "/assets/images/followerFeatures/keesy/dynamic-comparison-section-visual4-right.png"
                }]
            }],
            aiGrowComparison: [{
                title: "AiGrow Offers",
                class: "bg-red",
                path: "M6 18L18 6M6 6l12 12",
                items: [{
                    statement: "Cheap, low-quality followers",
                    image: "/assets/images/followerFeatures/aigrow/dynamic-comparison-section-visual1-left.png"
                }, {
                    statement: "Exploiting workforce",
                    image: "/assets/images/followerFeatures/aigrow/dynamic-comparison-section-visual2-left.png"
                }, {
                    statement: "No automation tools",
                    image: "/assets/images/followerFeatures/aigrow/dynamic-comparison-section-visual3-left.png"
                }, {
                    statement: "Unreachable support",
                    image: "/assets/images/followerFeatures/aigrow/dynamic-comparison-section-visual4-left.png"
                }, {
                    statement: "Expensive prices",
                    image: "/assets/images/followerFeatures/aigrow/dynamic-comparison-section-visual5-left.png"
                }]
            }, {
                title: "Kicksta offers",
                class: "bg-green",
                path: "M4.5 12.75l6 6 9-13.5",
                items: [{
                    statement: "Real, active followers",
                    image: "/assets/images/followerFeatures/aigrow/dynamic-comparison-section-visual1-right.png"
                }, {
                    statement: "Automated Organic Growth",
                    image: "/assets/images/followerFeatures/aigrow/dynamic-comparison-section-visual2-right.png"
                }, {
                    statement: "AI-powered targeting",
                    image: "/assets/images/followerFeatures/aigrow/dynamic-comparison-section-visual3-right.png"
                }, {
                    statement: "24/7 support",
                    image: "/assets/images/followerFeatures/aigrow/dynamic-comparison-section-visual4-right.png"
                }, {
                    statement: "Affordable prices",
                    image: "/assets/images/followerFeatures/aigrow/dynamic-comparison-section-visual5-right.png"
                }]
            }],
            upGrowComparison: [{
                title: "UpGrow Offers",
                class: "bg-red",
                path: "M6 18L18 6M6 6l12 12",
                items: [{
                    statement: "Manual strategies for growth",
                    image: "/assets/images/followerFeatures/upgrow/dynamic-comparison-section-visual1-left.png"
                }, {
                    statement: "Paid media and SEO services",
                    image: "/assets/images/followerFeatures/upgrow/dynamic-comparison-section-visual2-left.png"
                }, {
                    statement: "No automation, hands-on campaigns",
                    image: "/assets/images/followerFeatures/upgrow/dynamic-comparison-section-visual3-left.png"
                }, {
                    statement: "Expensive plans",
                    image: "/assets/images/followerFeatures/upgrow/dynamic-comparison-section-visual4-left.png"
                }]
            }, {
                title: "Kicksta offers",
                class: "bg-green",
                path: "M4.5 12.75l6 6 9-13.5",
                items: [{
                    statement: "AI-powered targeting for Instagram",
                    image: "/assets/images/followerFeatures/upgrow/dynamic-comparison-section-visual1-right.png"
                }, {
                    statement: "Real, organic followers who engage",
                    image: "/assets/images/followerFeatures/upgrow/dynamic-comparison-section-visual2-right.png"
                }, {
                    statement: "Fully automated growth, no manual work",
                    image: "/assets/images/followerFeatures/upgrow/dynamic-comparison-section-visual3-right.png"
                }, {
                    statement: "Affordable pricing",
                    image: "/assets/images/followerFeatures/upgrow/dynamic-comparison-section-visual4-right.png"
                }]
            }],
            pathSocialComparison: [{
                title: "Path Social Offers",
                class: "bg-red",
                path: "M6 18L18 6M6 6l12 12",
                items: [{
                    statement: "Manual, labor-intensive growth",
                    image: "/assets/images/followerFeatures/path-social/dynamic-comparison-section-visual1-left.png"
                }, {
                    statement: "Risk of low-quality followers",
                    image: "/assets/images/followerFeatures/path-social/dynamic-comparison-section-visual2-left.png"
                }, {
                    statement: "Limited automation and tools",
                    image: "/assets/images/followerFeatures/path-social/dynamic-comparison-section-visual3-left.png"
                }, {
                    statement: "Inconsistent customer support",
                    image: "/assets/images/followerFeatures/path-social/dynamic-comparison-section-visual4-left.png"
                }]
            }, {
                title: "Kicksta offers",
                class: "bg-green",
                path: "M4.5 12.75l6 6 9-13.5",
                items: [{
                    statement: "Real, active followers who engage",
                    image: "/assets/images/followerFeatures/path-social/dynamic-comparison-section-visual1-right.png"
                }, {
                    statement: "Sustainable, AI-powered growth",
                    image: "/assets/images/followerFeatures/path-social/dynamic-comparison-section-visual2-right.png"
                }, {
                    statement: "24/7 customer support",
                    image: "/assets/images/followerFeatures/path-social/dynamic-comparison-section-visual3-right.png"
                }, {
                    statement: "Affordable and transparent pricing",
                    image: "/assets/images/followerFeatures/path-social/dynamic-comparison-section-visual4-right.png"
                }]
            }],
            autoChange: function() {
                var e = this;
                clearInterval(this.intervalId),
                this.intervalId = setInterval(function() {
                    e.change((e.selected + 1) % 3)
                }, 3e3)
            },
            change: function(e) {
                this.selected = e,
                this.autoChange()
            }
        }
    }
    ,
    window.subscribeApiWithParentForm = function() {
        return i("/api/subscribe", {
            customer_type: "",
            email: "",
            source: ""
        }, function() {
            h;
            var e = document.getElementById("parentForm");
            void 0 !== e && Alpine.$data(e).submitData()
        })
    }
    ,
    window.subscribeApiForm = function() {
        return i("/api/subscribe", {
            customer_type: "",
            email: "",
            source: ""
        })
    }
    ,
    window.engagementCalculatorForm = function() {
        return {
            input: "",
            summary: null,
            showModal: !1,
            checkCookie: !0,
            loading: !1,
            errorMessage: "",
            validateInput: function() {
                "" === this.input ? this.errorMessage = "Username required" : (this.errorMessage = "",
                this.openModal())
            },
            openModal: function() {
                null == getCookie("email_submitted") && this.checkCookie ? this.showModal = !0 : this.submitData()
            },
            submitData: function() {
                var e = this;
                this.showModal = !1,
                this.checkCookie = !1,
                this.loading = !0,
                fetch("https://relay-api.kicksta.co/api/instagram/user/" + this.input + "?source=engagement_calculator", {
                    method: "GET",
                    headers: {
                        Accept: "application/json"
                    }
                }).then(function(e) {
                    return e.json()
                }).then(function(t) {
                    e.loading = !1,
                    void 0 !== t.summary ? (e.summary = t.summary,
                    window.dataLayer = window.dataLayer || [],
                    window.dataLayer.push({
                        event: "calculate_engagement_rate",
                        input: e.input
                    })) : e.errorMessage = "Oops! Something went wrong while submitting the form."
                }).catch(function(t) {
                    e.loading = !1,
                    e.errorMessage = "Oops! Something went wrong while submitting the form."
                })
            }
        }
    }
    ,
    window.hashtagGeneratorForm = function() {
        return {
            input: "",
            hashtags: null,
            showModal: !1,
            checkCookie: !0,
            loading: !1,
            errorMessage: "",
            clipboardButtonText: "Copy hashtags",
            validateInput: function() {
                "" === this.input ? this.errorMessage = "Hashtag required" : (this.errorMessage = "",
                this.openModal())
            },
            openModal: function() {
                null == getCookie("email_submitted") && this.checkCookie ? this.showModal = !0 : this.submitData()
            },
            submitData: function() {
                var e = this;
                this.showModal = !1,
                this.checkCookie = !1,
                this.loading = !0,
                fetch("https://relay-api.kicksta.co/api/instagram/tags/" + this.input + "?source=hashtag_generator", {
                    method: "GET",
                    headers: {
                        Accept: "application/json"
                    }
                }).then(function(e) {
                    return e.json()
                }).then(function(t) {
                    e.loading = !1,
                    void 0 !== t.all_hashtags ? (e.hashtags = e.shuffleAndSlice(t.all_hashtags ? t.all_hashtags : []),
                    window.dataLayer = window.dataLayer || [],
                    window.dataLayer.push({
                        event: "generate_hashtags",
                        input: e.input
                    })) : e.errorMessage = "Oops! Something went wrong while submitting the form."
                }).catch(function(t) {
                    e.loading = !1,
                    e.errorMessage = "Oops! Something went wrong while submitting the form."
                })
            },
            copyToClipboard: function() {
                navigator.clipboard.writeText(this.hashtags.join(" ")),
                this.clipboardButtonText = "All Hashtags Copied"
            },
            shuffleAndSlice: function(e) {
                for (var t = e.length - 1; t > 0; t--) {
                    var s = Math.floor(Math.random() * (t + 1))
                      , a = [e[s], e[t]];
                    e[t] = a[0],
                    e[s] = a[1]
                }
                return e.slice(0, 75)
            }
        }
    }
    ,
    window.contactApiForm = function() {
        return i("/api/contact", {
            name: "",
            email: "",
            channel: "",
            phone: "",
            message: ""
        })
    }
    ,
    window.writersApiForm = function() {
        return i("/api/writers", {
            first_name: "",
            last_name: "",
            email: "",
            job: "",
            company: "",
            company_url: "",
            linkedin: "",
            article1: "",
            article2: "",
            article3: "",
            pitch: "",
            notes: ""
        })
    }
    ,
    window.banner = function() {
        return {
            banner: !1,
            headerHeight: 0,
            init: function() {
                var e = this;
                this.checkCookie(),
                window.onload = function() {
                    e.getHeaderHeight()
                }
            },
            checkCookie: function() {
                null == getCookie("kickbanner") && (this.banner = !0)
            },
            closeBanner: function() {
                this.banner = !1,
                createCookie(24, "kickbanner")
            },
            getHeaderHeight: function() {
                var e = document.getElementById("header");
                if (e) {
                    var t = e.offsetHeight;
                    this.headerHeight = t
                }
            }
        }
    }
    ,
    window.timer = function() {
        return {
            expiry: null,
            remaining: null,
            init: function() {
                var e = this;
                this.checkCookie(),
                this.setRemaining(),
                setInterval(function() {
                    e.setRemaining()
                }, 1e3)
            },
            checkCookie: function() {
                var e = getCookie("kickcounter");
                if (null == e) {
                    var t = new Date;
                    t.setHours(t.getHours() + 3),
                    t.setMinutes(t.getMinutes() + 42),
                    t.setSeconds(t.getSeconds() + 57),
                    this.expiry = t,
                    createCookie(this.expiry.toUTCString(), "kickcounter")
                } else {
                    var s = new Date(e);
                    if (s >= new Date)
                        this.expiry = s;
                    else {
                        var a = new Date;
                        a.setHours(a.getHours() + 3),
                        a.setMinutes(a.getMinutes() + 42),
                        a.setSeconds(a.getSeconds() + 57),
                        this.expiry = a,
                        createCookie(this.expiry.toUTCString(), "kickcounter")
                    }
                }
            },
            setRemaining: function() {
                var e = this.expiry - (new Date).getTime();
                this.remaining = parseInt(e / 1e3)
            },
            days: function() {
                return {
                    value: this.remaining / 86400,
                    remaining: this.remaining % 86400
                }
            },
            hours: function() {
                return {
                    value: this.days().remaining / 3600,
                    remaining: this.days().remaining % 3600
                }
            },
            minutes: function() {
                return {
                    value: this.hours().remaining / 60,
                    remaining: this.hours().remaining % 60
                }
            },
            seconds: function() {
                return {
                    value: this.minutes().remaining
                }
            },
            format: function(e) {
                return ("0" + parseInt(e)).slice(-2)
            },
            time: function() {
                return {
                    hours: this.format(this.hours().value),
                    minutes: this.format(this.minutes().value),
                    seconds: this.format(this.seconds().value)
                }
            }
        }
    }
    ,
    window.popup = function() {
        return {
            showPopup: !1,
            init: function() {
                void 0 === getCookie("kickpopup") && setTimeout(function() {
                    var e = document.querySelector('div[x-data="popup"]');
                    Alpine.$data(e).showPopup = !0,
                    document.body.style.overflow = "hidden"
                }, 3e4)
            },
            closePopup: function() {
                createCookie(24, "kickpopup"),
                this.showPopup = !1,
                document.body.style.overflow = "auto"
            },
            redirectToPage: function() {
                this.closePopup(),
                window.location.pathname = "/pricing"
            }
        }
    }
    ,
    window.squeezePopup = function() {
        return {
            showPopup: !1,
            init: function() {
                getCookie("squeezePopup") || setTimeout(function() {
                    var e = document.querySelector('div[x-data="squeezePopup"]');
                    Alpine.$data(e).showPopup = !0,
                    document.body.style.overflow = "hidden"
                }, 17500)
            },
            closePopup: function() {
                createCookie(24, "squeezePopup"),
                this.showPopup = !1,
                document.body.style.overflow = "auto"
            },
            redirectToPage: function() {
                this.closePopup(),
                window.location.href = "https://app.kicksta.co/register?coupon=RTGFY20"
            }
        }
    }
    ,
    window.pricingSwitcher = function() {
        return {
            selectedOption: "quarterly",
            init: function() {
                var e = new URLSearchParams(window.location.search).get("plan");
                e && ["monthly", "quarterly", "yearly"].includes(e) && (this.selectedOption = e);
                var t = window.location.hash;
                if (t) {
                    var s = new URLSearchParams(t.split("?")[1]).get("plan");
                    s && ["monthly", "quarterly", "yearly"].includes(s) && (this.selectedOption = s)
                }
            },
            switchPlan: function(e) {
                this.selectedOption = e;
                var t = new URL(window.location);
                t.searchParams.set("plan", e),
                window.history.pushState({}, "", t)
            },
            isMonthlySelected: function() {
                return "monthly" === this.selectedOption
            },
            isQuarterlySelected: function() {
                return "quarterly" === this.selectedOption
            },
            isYearlySelected: function() {
                return "yearly" === this.selectedOption
            }
        }
    }
    ,
    window.marqueeEffect = function() {
        return {
            init: function() {
                var e = this;
                this.$nextTick(function() {
                    var t = e.$refs.content
                      , s = e.$refs.item.cloneNode(!0);
                    t.appendChild(s)
                })
            }
        }
    }
}
]);
