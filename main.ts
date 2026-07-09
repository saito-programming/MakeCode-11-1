serial.onDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    basic.showString(serial.readLine())
})
serial.setBaudRate(BaudRate.BaudRate115200)
