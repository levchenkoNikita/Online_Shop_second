const func = async () => {
    await setTimeout(() => {
        console.log("FFF")
    }, 0)
    count = 0
    while (count < 10000) {
        if(count == 500) console.log('g')
        count++
    }
}

func()

setTimeout(() => {
    console.log("GHBDTNNNNNNNNN")
}, 0)

count = 0
while (count < 100000) {
    if(count == 500) console.log('f')
    count++
}

