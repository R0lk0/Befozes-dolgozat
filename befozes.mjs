import fs from 'fs'

let content = fs.readFileSync("uvegek.txt", {encoding: "UTF-8"})
const uvegek = content.split(',').map(Number)


console.log("2. feladat")
let urtartalom = 300
while (!(0 < urtartalom && urtartalom <= 200)){
    console.log("0 és 200 közötti számot írj be!")
    urtartalom = 35
}
console.log(`Mari néni lekvárja (dl): ${urtartalom}`)


console.log("3. feladat")
const legnagyobb = Math.max(...uvegek)
console.log(`A legnagyobb üveg: ${legnagyobb} dl és ${uvegek.findIndex(x => x == legnagyobb)+1}. sorban van.`)

let osszuveg = 0
uvegek.forEach(x => osszuveg += x)
if (osszuveg >= urtartalom){
    console.log("Elegendő üveg volt.")
}
else{
    console.log("Maradt lekvár.")
}