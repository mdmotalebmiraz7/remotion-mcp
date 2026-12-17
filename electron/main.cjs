const { app, BrowserWindow, shell } = require('electron');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
let win; const children=[];
const root=path.resolve(__dirname,'..');
function startServices(){
  fs.mkdirSync(path.join(root,'workspace'),{recursive:true});
  const logPath=path.join(root,'workspace','studio.log');
  const logFd=fs.openSync(logPath,'a');
  const env={...process.env,PORT:process.env.PORT||'8787',RMCP_TOKEN:process.env.RMCP_TOKEN||'local-studio',RMCP_COLAB_ROOT:root,RMCP_MCP_LOG:logPath,RMCP_LOCAL_DESKTOP:'1',NO_COLOR:'1'};
  const node=spawn('node',[path.join(root,'dist','http.js')],{cwd:root,env,stdio:['ignore',logFd,logFd],windowsHide:true}); children.push(node);
  const py=process.platform==='win32'?'python':'python3';
  const ui=spawn(py,[path.join(root,'tools','colab_live.py')],{cwd:root,env:{...env,RMCP_MCP_URL:'Local desktop connection'},stdio:'ignore',windowsHide:true}); children.push(ui);
}
function createWindow(){ win=new BrowserWindow({width:1440,height:940,minWidth:1050,minHeight:700,backgroundColor:'#080d18',title:'Remotion Live Studio',webPreferences:{contextIsolation:true,nodeIntegration:false}}); win.loadURL(process.env.RMCP_STUDIO_URL||'http://127.0.0.1:7860'); win.webContents.setWindowOpenHandler(({url})=>{shell.openExternal(url);return {action:'deny'};}); }
app.whenReady().then(()=>{startServices();setTimeout(createWindow,4500);app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)createWindow();});});
app.on('before-quit',()=>children.forEach(p=>{try{p.kill();}catch{}}));
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit();});
