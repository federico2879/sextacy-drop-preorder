// SEXTACY DROP //02 — paste this entire file into the Apps Script project
// attached to the NEW, PRIVATE Google Sheet. Run setupDrop02 once in the editor.
// Deploy as a web app (execute as you, access: Anyone). Never share the sheet publicly.

const CATALOG = [
  { id: "3", name: "SEXTACY RECORDS hoodie", price: 50 },
  { id: "1", name: "RECORDS 2024 longsleeve", price: 30 },
  { id: "4", name: "SXTRTM tee", price: 25 },
  { id: "2", name: "I LOVE SEXTACY tee", price: 20 },
  { id: "5", name: "TESCHIO tee", price: 25 },
];
const SIZES = ["XS", "S", "M", "L", "XL"];
const STATUSES = ["Da contattare", "Da pagare", "Pagato", "Consegnato", "Annullato"];
const ORDERS = "Ordini";
const SUMMARY = "Riepilogo";
const META_HEADERS = ["Codice", "Data", "Nome", "Cognome", "Email", "Telefono", "Instagram", "Prodotti", "Totale (€)", "Stato", "Request ID", "Payload hash"];
const VARIANTS = CATALOG.flatMap(p => SIZES.map(size => ({key:p.id + ":" + size, header:p.name + " " + size})));
const HEADERS = META_HEADERS.concat(VARIANTS.map(v => v.header));

function setupDrop02() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error("Open Apps Script from the new spreadsheet: Extensions > Apps Script.");
  const props = PropertiesService.getScriptProperties();
  props.setProperty("DROP02_SHEET_ID", ss.getId());
  let orders = ss.getSheetByName(ORDERS);
  if (!orders) orders = ss.insertSheet(ORDERS);
  if (orders.getMaxColumns() < HEADERS.length) orders.insertColumnsAfter(orders.getMaxColumns(), HEADERS.length - orders.getMaxColumns());
  if (orders.getLastRow() === 0) orders.getRange(1,1,1,HEADERS.length).setValues([HEADERS]);
  else if (JSON.stringify(orders.getRange(1,1,1,HEADERS.length).getDisplayValues()[0]) !== JSON.stringify(HEADERS)) throw new Error("The Ordini tab already contains a different data layout. Use a new private spreadsheet.");
  orders.setFrozenRows(1);
  orders.getRange(1,1,1,HEADERS.length).setBackground("#080808").setFontColor("#ffffff").setFontWeight("bold").setWrap(true);
  orders.setRowHeight(1,36);
  orders.setColumnWidth(1,150); orders.setColumnWidth(2,155);
  orders.setColumnWidths(3,2,130); orders.setColumnWidth(5,230);
  orders.setColumnWidths(6,2,150); orders.setColumnWidth(8,420);
  orders.setColumnWidth(9,110); orders.setColumnWidth(10,145);
  orders.getRange("B2:B").setNumberFormat("dd/MM/yyyy HH:mm");
  orders.getRange("C2:G").setNumberFormat("@");
  orders.getRange("I2:I").setNumberFormat('€0.00');
  const statusRule = SpreadsheetApp.newDataValidation().requireValueInList(STATUSES,true).setAllowInvalid(false).build();
  orders.getRange(2,10,Math.max(1,orders.getMaxRows()-1),1).setDataValidation(statusRule);
  orders.hideColumns(11,HEADERS.length-10);
  let summary = ss.getSheetByName(SUMMARY);
  if (!summary) summary = ss.insertSheet(SUMMARY);
  // Only rewrite the generated matrix (A1:G7), not unrelated cells.
  summary.getRange(1,1,1,7).setValues([["Prodotto",...SIZES,"Totale"]]);
  CATALOG.forEach((p,index) => {
    const row=index+2;
    const formulas=SIZES.map(size=>{
      const column=columnLetter(META_HEADERS.length+VARIANTS.findIndex(v=>v.key===p.id+":"+size)+1);
      return '=SUMIF(Ordini!$J$2:$J,"<>Annullato",Ordini!'+column+'$2:'+column+')';
    });
    summary.getRange(row,1).setValue(p.name);
    summary.getRange(row,2,1,5).setFormulas([formulas]);
    summary.getRange(row,7).setFormula("=SUM(B"+row+":F"+row+")");
  });
  const last=CATALOG.length+2;
  summary.getRange(last,1).setValue("TOTALE");
  summary.getRange(last,2,1,6).setFormulas([["B","C","D","E","F","G"].map(c=>"=SUM("+c+"2:"+c+(last-1)+")")]);
  summary.getRange(1,1,1,7).setBackground("#080808").setFontColor("#ffffff").setFontWeight("bold");
  summary.getRange(last,1,1,7).setBackground("#eeeeee").setFontWeight("bold");
  summary.setColumnWidth(1,260); summary.setColumnWidths(2,6,90);
  summary.setFrozenRows(1);
  summary.getRange(2,2,last-1,6).setNumberFormat("0");
  if (!props.getProperty("DROP02_COUNTER")) props.setProperty("DROP02_COUNTER","0");
  SpreadsheetApp.flush();
}

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({ok:true,service:"SEXTACY DROP 02"})).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const pageMode = !!(e && e.parameter && e.parameter.mode === "page");
  let reply;
  try {
    if (!e || !e.parameter || typeof e.parameter.payload !== "string" || e.parameter.payload.length > 20000) throw new Error("Invalid request.");
    const request = validatePayload_(JSON.parse(e.parameter.payload));
    reply = saveOrder_(request);
  } catch (err) {
    // Don't log names, emails, phone numbers or full payloads.
    reply = {ok:false, message:"We couldn't verify the preorder. Please retry the original request or contact Sextacy."};
  }
  if (pageMode) return confirmationPage_(reply);
  return ContentService.createTextOutput(JSON.stringify(reply)).setMimeType(ContentService.MimeType.JSON);
}

function validatePayload_(raw) {
  if (!raw || typeof raw !== "object" || raw.website || raw.privacy !== true ||
      typeof raw.requestId !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(raw.requestId)) throw new Error("Invalid request.");
  const required = (v,max) => {
    if (typeof v !== "string" || !v.trim() || v.trim().length > max || /[\u0000-\u001f]/.test(v)) throw new Error("Invalid field.");
    return v.trim();
  };
  const firstName=required(raw.firstName,70),lastName=required(raw.lastName,70),email=required(raw.email,254).toLowerCase(),phone=required(raw.phone,25);
  const digits=phone.replace(/\D/g,"");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^[+\d\s().-]+$/.test(phone) || digits.length<8 || digits.length>15) throw new Error("Invalid contact.");
  let instagram="";
  if (raw.instagram) instagram=required(raw.instagram,32);
  if (!Array.isArray(raw.items) || raw.items.length < 1 || raw.items.length > VARIANTS.length) throw new Error("Invalid items.");
  const seen=new Set(), items=[];
  let count=0,total=0;
  raw.items.forEach(item=>{
    if (!item || typeof item.productId !== "string") throw new Error("Invalid item.");
    const product=CATALOG.find(p=>p.id===item.productId);
    if (!product || !SIZES.includes(item.size) || !Number.isInteger(item.quantity) || item.quantity<1 || item.quantity>99) throw new Error("Invalid item.");
    const key=product.id+":"+item.size;
    if (seen.has(key)) throw new Error("Duplicate item.");
    seen.add(key);
    count+=item.quantity; total+=product.price*item.quantity;
    items.push({productId:product.id,name:product.name,size:item.size,quantity:item.quantity,price:product.price});
  });
  if(count>100)throw new Error("Too many items.");
  items.sort((a,b)=>(a.productId+":"+a.size).localeCompare(b.productId+":"+b.size));
  return {requestId:raw.requestId.toLowerCase(),firstName,lastName,email,phone,instagram,items,total};
}

function saveOrder_(request) {
  const props=PropertiesService.getScriptProperties();
  const sheetId=props.getProperty("DROP02_SHEET_ID");
  if (!sheetId) throw new Error("Run setupDrop02.");
  const lock=LockService.getScriptLock();
  if (!lock.tryLock(15000)) throw new Error("Please retry.");
  try {
    const sheet=SpreadsheetApp.openById(sheetId).getSheetByName(ORDERS);
    if (!sheet || JSON.stringify(sheet.getRange(1,1,1,HEADERS.length).getDisplayValues()[0]) !== JSON.stringify(HEADERS)) throw new Error("Order layout changed.");
    const signature=JSON.stringify([request.firstName,request.lastName,request.email,request.phone,request.instagram,request.items,request.total]);
    const hash=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,signature).map(b=>("0"+(b&255).toString(16)).slice(-2)).join("");
    const last=sheet.getLastRow();
    if (last>1) {
      const match=sheet.getRange(2,11,last-1,1).createTextFinder(request.requestId).matchEntireCell(true).findNext();
      if (match) {
        const previous=sheet.getRange(match.getRow(),1,1,META_HEADERS.length).getValues()[0];
        if (previous[11]!==hash) throw new Error("Request reference mismatch.");
        return {ok:true,requestId:request.requestId,code:previous[0],total:previous[8]};
      }
    }
    let counter=Number(props.getProperty("DROP02_COUNTER")||0);
    if (!Number.isSafeInteger(counter)||counter<0) throw new Error("Invalid counter.");
    let code;
    do{
      counter++;
      code="SXT-02-"+String(counter).padStart(4,"0");
    }while(last>1 && sheet.getRange(2,1,last-1,1).createTextFinder(code).matchEntireCell(true).findNext());
    props.setProperty("DROP02_COUNTER",String(counter));
    const text= request.items.map(i=>i.name+" / "+i.size+" × "+i.quantity).join(" | ");
    const quantities=VARIANTS.map(v=>request.items.find(i=>i.productId+":"+i.size===v.key)?.quantity||0);
    const row=[code,new Date(),safeCell_(request.firstName),safeCell_(request.lastName),safeCell_(request.email),safeCell_(request.phone),safeCell_(request.instagram),text,request.total,"Da contattare",request.requestId,hash,...quantities];
    // Single append is the authoritative record; the supplier summary uses live formulas.
    sheet.appendRow(row);
    SpreadsheetApp.flush();
    return {ok:true,requestId:request.requestId,code,total:request.total};
  }finally{lock.releaseLock();}
}

function safeCell_(text) {
  // Avoid formula interpretion for user-entered values beginning with operators.
  return /^[=+\-@]/.test(text) ? "'"+text : text;
}

function columnLetter(n) {
  let result="";
  while(n>0){n--;result=String.fromCharCode(65+n%26)+result;n=Math.floor(n/26);}
  return result;
}

function confirmationPage_(reply) {
  const success=reply.ok===true;
  const title=success?"Preorder received":"Preorder not verified";
  const code=success && /^SXT-02-\d{4,}$/.test(reply.code)?reply.code:"";
  const id=success && /^[0-9a-f-]{36}$/.test(reply.requestId)?reply.requestId:"";
  const total=success && Number.isFinite(reply.total)?reply.total+" €":"";
  const back=success?"https://www.sextacyrecords.com/merch?preorder-complete="+encodeURIComponent(id):"https://www.sextacyrecords.com/cart";
  const html='<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1"><base target="_top"><style>body{background:#080808;color:#ededed;font-family:Arial,sans-serif;min-height:100vh;margin:0;display:grid;place-items:center;text-align:center;padding:24px;box-sizing:border-box}main{max-width:480px}h1{font-size:26px;letter-spacing:2px}h2{font-size:32px}p{color:#bbb;line-height:1.6}a{display:inline-block;color:white;border:1px solid white;padding:14px 20px;text-decoration:none;letter-spacing:2px;font-size:12px;margin-top:22px;text-transform:uppercase}</style></head><body><main><p>SEXTACY · DROP //02</p><h1>'+title+'</h1>'+(success?'<h2>'+code+'</h2><p>Total: '+total+'</p><p>Keep this reference. No payment has been taken. We will contact you about payment and collection.</p>':'<p>We could not confirm your request. Go back to your preorder or contact Sextacy.</p>')+'<a href="'+back+'">'+(success?'Back to collection':'Back to preorder')+'</a></main></body></html>';
  return HtmlService.createHtmlOutput(html).setTitle("Sextacy — "+title).addMetaTag("viewport","width=device-width, initial-scale=1");
}
