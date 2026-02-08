
//Data Driven

//Data Stored in xlsx/JSON----> used in test Script,,,,

const XLSX=require('xlsx')

function readData(path,sheets){

    const workBook=XLSX.readFile(path)

    const sheet=workBook.SheetNames(sheets)

    //to access the xlsx files to JSON files.....

    return XLSX.utils.sheet_to_json

}

module.exports={readData}