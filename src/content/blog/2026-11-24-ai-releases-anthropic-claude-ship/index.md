---
title: "Anthropic เปิด Claude Ship เบตา ให้ AI ช่วยตรวจและแก้ pull request"
seoTitle: "Claude Ship คืออะไร Anthropic เปิดเบตาช่วยทีมตรวจ pull request บน GitHub"
description: "Claude Ship รวม Code Review กับเอเจนต์เบตาสำหรับแก้และอนุมัติ PR ตามนโยบายทีม รองรับ Team และ Enterprise"
pubDate: "2026-11-24"
tags: ["AI Releases"]
coverImage: "./cover.png"
---

Anthropic เปิดตัว Claude Ship แบบเบตาเมื่อวันที่ 23 พฤศจิกายน 2026 เพื่อช่วยทีมพัฒนาจัดการ pull request บน GitHub ตั้งแต่ตรวจโค้ด แก้ปัญหา ไปจนถึงตัดสินใจอนุมัติตามนโยบายที่ทีมกำหนด บทความนี้ตรวจสอบข้อมูลวันที่ 24 พฤศจิกายน โดยอ้างอิง [ประกาศ Claude Ship ของ Anthropic](https://claude.com/resources/articles/introducing-claude-ship)

## สามส่วนทำงานร่วมกัน

Claude Ship ประกอบด้วย Code Review ที่เปิดใช้งานทั่วไปอยู่ก่อนแล้ว และเอเจนต์ใหม่สองส่วนที่ยังเป็นเบตา คือ PR Steward กับ Claude Approvals

Code Review ตรวจการเปลี่ยนแปลงโดยพิจารณาโค้ดใน repository แล้วส่งข้อค้นพบกลับไปยัง pull request ส่วน PR Steward ช่วยจัดการผลตรวจอัตโนมัติที่ล้มเหลว ความขัดแย้งของโค้ด และข้อเสนอแนะจากผู้ตรวจ โดยอธิบายสิ่งที่แก้และวิธีย้อนกลับ PR Steward ไม่ได้อนุมัติหรือ merge ด้วยตัวเอง [Reuters รายงานเพิ่มเติม](https://www.investing.com/news/stock-market-news/anthropic-launches-claude-ship-to-help-developers-ship-code-faster-5046300)

Claude Approvals ประเมินตามนโยบายที่ทีมเขียนไว้ ทีมสามารถให้บางการเปลี่ยนแปลงได้รับอนุมัติโดยอัตโนมัติเมื่อเข้าเงื่อนไข และกำหนดกรณีที่ต้องให้คนตัดสินใจได้ Anthropic แนะนำให้เริ่มทดลองนโยบายใน observe mode ก่อนนำไปใช้จริง

## ใครใช้ได้ และคิดค่าใช้จ่ายอย่างไร

บริการรองรับ repository บน GitHub สำหรับองค์กรที่ใช้ Claude Team และ Enterprise โดย Code Review เปิดใช้งานทั่วไป ส่วน PR Steward และ Claude Approvals ยังเป็นเบตา Anthropic ระบุว่าบริการนี้ยังไม่รองรับองค์กรที่ใช้ Zero Data Retention, การตั้งค่า HIPAA หรือ customer-managed encryption keys

การใช้งานคิดตามจำนวนโทเค็นและอาจเพิ่มค่าใช้จ่ายองค์กร ผู้ดูแลกำหนดเพดานค่าใช้จ่ายของ Code Review และ PR Steward ได้ ส่วน Claude Approvals ไม่มีค่าพื้นฐาน แต่ classifier ในนโยบายคิดตามโทเค็น และนโยบายที่เรียก Code Review มีค่าใช้จ่ายแม้อยู่ใน observe mode

Anthropic เริ่มทยอยเปิดคำสั่ง `/ship` ใน Claude Code และแอปเดสก์ท็อปตั้งแต่วันประกาศ การทยอยเปิดใช้ไม่ได้รับประกันว่าทุกบัญชีจะเห็นคำสั่งพร้อมกัน Claude Ship ใช้ AI จึงอาจพลาดบั๊กหรือช่องโหว่ได้ ทีมยังต้องกำหนดขอบเขตและกระบวนการตรวจที่เหมาะกับงานของตน

ภาพปกเป็นแผนภาพ Claude Ship ที่ Anthropic เผยแพร่พร้อมประกาศ เป็นภาพอธิบายขั้นตอนของผลิตภัณฑ์โดยตรง
