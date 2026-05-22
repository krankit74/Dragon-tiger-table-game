export default class SocketConnection {
    constructor(scene) {
        this.scene = scene;
    }
    async create() {
        let urlString = window.location.href;

        let queryStringData = urlString.split("?")[1];

        this.baseURL = "https://stagbknd.brinogames.com";
        // this.baseURL = "http://192.168.0.17:5000";
        let fullUrl = this.baseURL + "/hubs/Tbl_1DayDragonTigerHub?" + queryStringData;

        this.connection = new signalR.HubConnectionBuilder()
            .withUrl(fullUrl, {
                skipNegotiation: true,
                transport: signalR.HttpTransportType.WebSockets,
            })
            .withAutomaticReconnect([100, 150, 200])
            .configureLogging(signalR.LogLevel.Information)
            .build();

        console.log("url", this.connection);
        try {
            await this.connection.start();
            console.log("Connection started");

        } catch (error) {
            console.log(error);
        }
        // this.connection.on("OnConError", (data) => {
        //   console.log("On ConError", JSON.parse(this.DataDecryption(data)))
        // })

        window.addEventListener("offline", () => {
            this.scene.background.connectionlossPopup()
        });

        window.addEventListener("online", async () => {
            this.scene.background.connectionlossPopupHide(); // hide the spine popup
            try {
                if (this.connection.state === signalR.HubConnectionState.Disconnected) {
                    await this.connection.start();
                }
            } catch (error) { }
        });

        this.connection.on("EventResponse", (data) => {

            this.eventResponseData = this.DataDecryption(data);
            this.eventResponseJsonData = JSON.parse(this.eventResponseData);
            this.method = this.eventResponseJsonData.Method;
            // console.log(`METHOD : ${this.method}`, this.eventResponseJsonData);

            switch (this.method) {
                case 2:

                    this.emitEventToGame("METHOD2", {
                        data: this.eventResponseJsonData.Data,
                    });
                    this.pm = this.eventResponseJsonData.Data.pm

                    // this.sendCallALert()

                    break;

                case 3:
                    this.emitEventToGame("METHOD3", {
                        data: this.eventResponseJsonData.Data,
                    });
                    break;

                case 6:
                    this.emitEventToGame("METHOD6", {
                        data: this.eventResponseJsonData.Data,
                    });
                    break;
                case 7:
                    this.emitEventToGame("METHOD7", {
                        data: this.eventResponseJsonData,
                    });
                    break;
                case 8:
                    this.emitEventToGame("METHOD8", {
                        data: this.eventResponseJsonData.Data,
                    });
                    break;
                case 9:
                    this.emitEventToGame("METHOD9", {
                        data: this.eventResponseJsonData.Data,
                    });
                    break;
                case 11:
                    this.emitEventToGame("METHOD11", {
                        data: this.eventResponseJsonData.Data,
                    });
                    break;
                case 14:
                    this.emitEventToGame("METHOD14", {
                        data: this.eventResponseJsonData.Data,
                    });
                    break;
                case 12:
                    this.emitEventToGame("METHOD12", {
                        data: this.eventResponseJsonData.Data,
                    });
                    break;
                case 23:
                    this.emitEventToGame("METHOD23", {
                        data: this.eventResponseJsonData.Data,
                    });

                    break;
            }
        });

        this.connection.on("TopFloaterAmt", (data) => {

            this.eventResponseData = this.DataDecryption(data);
            this.eventResponseJsonData = JSON.parse(this.eventResponseData);
            this.methodforFloatAmt = this.eventResponseJsonData.Method;
            // console.log(`METHODFLOAT : ${this.methodforFloatAmt}`, this.eventResponseJsonData);


            this.emitEventToGame("METHOD0", {
                data: this.eventResponseJsonData.Data,
            });
            // console.log("floatamot data", this.eventResponseJsonData.Data);

        })

        this.connection.on("ongamealert", (data) => {
            const eventResponseData = this.DataDecryption(data);
            const eventResponseJsonData = JSON.parse(eventResponseData);
            // console.log("ongamealert event", eventResponseJsonData);
            if (eventResponseJsonData.action == "confirm") {
                this.scene.homeIcon.updateConfirm(eventResponseJsonData.msg, this.pm)
                // console.log("data realted to selfbet", eventResponseJsonData.msg);
            }
            else if (eventResponseJsonData.action == "notification") {
                this.scene.homeIcon.updateNotification(eventResponseJsonData.msg)

            }
            else if (eventResponseJsonData.action == "gotoHome") {
                this.scene.homeIcon.updateGoToHome(eventResponseJsonData.msg)
            }
            else if (eventResponseJsonData.action == "SelfBetUpdate") {
                // console.log("data for selfbet", eventResponseJsonData);
                this.scene.homeIcon.updateSelfbet(eventResponseJsonData.msg)
                this.scene.bottomlevel.updateSelfbet(eventResponseJsonData.data.Balance)
                this.scene.market.updateSelfbet(eventResponseJsonData.data.betamount, eventResponseJsonData.data.sid)

            }

        })

        this.connection.on("OnConError", (data) => {
            const eventResponseData = this.DataDecryption(data);
            const eventResponseJsonData = JSON.parse(eventResponseData);
            
            
        })
        
        // this.connection.on("onAuth", (data) => {
        //     const eventResponseData = this.DataDecryption(data);
        //     const eventResponseJsonData = JSON.parse(eventResponseData);
        //     console.log("data realead to onAuth", eventResponseJsonData);
        // })
    }



    emitEventToGame(eventName, payload) {
        this.scene.getMyDataFromBackend(eventName, payload);
    }

    sendBetRequestToSignalR(_betRes) {
        // console.log("betPlace data", _betRes);
        const betPlaceDataObject = {
            Data: _betRes,
            Method: 10,
            grpKey: this.scene.bottomlevel.groupKey
        };

        const betPlaceEncryptedData = this.DataEncryption(
            JSON.stringify(betPlaceDataObject)
        );
        // console.log("betPlaceDataObject", betPlaceDataObject);
        this.connection.invoke("OnEventRequest", betPlaceEncryptedData);

    }




    // Utility*********************************
    DataEncryption(plainData) {
        let key = CryptoJS.enc.Utf8.parse("81A3565AE4A94EBEB80467EE47083CA7");
        let iv = CryptoJS.enc.Utf8.parse("");
        let methodEncryptedData = CryptoJS.AES.encrypt(
            CryptoJS.enc.Utf8.parse(plainData),
            key,
            {
                keySize: 128 / 8,
                iv: iv,
                mode: CryptoJS.mode.CBC,
                padding: CryptoJS.pad.Pkcs7,
            }
        );
        return methodEncryptedData.toString();
    }
    /**
     * Data decryption
     * @param {text} encryptedData
     * @returns
     */
    DataDecryption(encryptedData) {
        let key = CryptoJS.enc.Utf8.parse("81A3565AE4A94EBEB80467EE47083CA7");
        let iv = CryptoJS.enc.Utf8.parse("");
        let methodDecryptedData = CryptoJS.AES.decrypt(encryptedData, key, {
            keySize: 128 / 8,
            iv: iv,
            mode: CryptoJS.mode.CBC,
            padding: CryptoJS.pad.Pkcs7,
        });
        return methodDecryptedData.toString(CryptoJS.enc.Utf8);
    }

    sendCallALert() {
        this.connection.invoke(
            "CallAlert",
            this.DataEncryption(JSON.stringify({ alertType: "SelfBetUpdate" })),

        );
        // console.log("data call alert");

    }
}






