import { createRequire } from "node:module"
import {randomBytes} from "node:crypto"
import {writeFileSync} from "node:fs"
const express=createRequire(new URL("../backend/package.json",import.meta.url))("express")
if(!/^mongodb:\/\/127\.0\.0\.1:\d+\/krino_test$/.test(process.env.MONGO_URI))throw Error("Test database only")
Object.assign(process.env,{NODE_ENV:"test",MOCK_MAIL:"true",VERIFY_EMAIL:"true",FRONTEND_URL:"http://127.0.0.1:3000",JWT_SECRET:randomBytes(48).toString("hex")})
const {createApp}=await import("../backend/app.js")
const {connectDB}=await import("../backend/config/db.js")
const {outbox}=await import("../backend/services/email.js")
await connectDB()
const app=express(),api=createApp()
app.use((req,res,next)=>req.path.startsWith("/api/")?api(req,res,next):next())
app.use(express.static("build"))
app.get("/{*any}",(req,res)=>res.sendFile(process.cwd()+"/build/index.html"))
setInterval(()=>{if(outbox.length)writeFileSync(process.env.OUTBOX,outbox.shift().text.split("\n")[1],{mode:0o600})},50)
app.listen(3000,"127.0.0.1")
