---
title: "AWS เปิด EC2 P7 ใช้ NVIDIA Rubin แล้ว เริ่มสองภูมิภาคสหรัฐฯ"
seoTitle: "AWS เปิด EC2 P7 ใช้ NVIDIA Rubin แล้ว เริ่มสองภูมิภาคสหรัฐฯ"
description: "P7-VeraRubin เชื่อม 72 GPU ส่วน P7-Rubin ใช้ 8 GPU เปิดผ่าน Capacity Blocks for ML ตั้งแต่ 1 ธันวาคม ยังไม่ใช่การเปิดในรีเจียนไทย"
pubDate: "2026-12-04"
tags: ["Hardware Infrastructure"]
coverImage: "./cover.jpg"
---

**AWS ประกาศให้ Amazon EC2 P7-VeraRubin UltraServers และ P7-Rubin instances พร้อมใช้งานทั่วไปตั้งแต่วันที่ 1 ธันวาคม 2026** โดยรุ่นแรกใช้ NVIDIA Vera Rubin NVL72 และรุ่นหลังใช้ Rubin GPU เป็นอีกความคืบหน้าของโครงสร้างพื้นฐานในงาน re:Invent รอบนี้ [ประกาศ AWS](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-ec2-p7-verarubin-rubin-available/) และ [ประกาศ NVIDIA](https://blogs.nvidia.com/blog/aws-vera-rubin-general-availability-amazon-ec2-agentic-physical-ai/)

## สองรูปแบบสำหรับงานคนละขนาด

P7-VeraRubin UltraServer เชื่อม **72 GPU ใน NVLink domain เดียว** AWS ระบุว่ามีพลังคำนวณ GPU 2.3 เท่า และแบนด์วิดท์หน่วยความจำ 2.4 เท่าเมื่อเทียบกับ P6e-GB300 UltraServers ออกแบบสำหรับโมเดล MoE ขนาดหลายล้านล้านพารามิเตอร์และงานบริบทยาว

เมื่อนำหลายเครื่องมารวมใน EC2 UltraClusters ระบบรองรับเครือข่าย EFAv5 สูงสุด **115.2 Tbps ต่อ UltraServer** เพื่อเชื่อมงานฝึกและให้บริการโมเดลขนาดใหญ่ข้ามเครื่อง

ส่วน P7-Rubin หนึ่ง instance มี **8 GPU** บริษัทระบุพลังคำนวณ 2.6 เท่าและแบนด์วิดท์หน่วยความจำ 2 เท่าของ P6-B300 โดยวางเป้าหมายที่ inference แบบ reasoning และ multimodal ของโมเดลขนาดประมาณหนึ่งล้านล้านพารามิเตอร์ลงมา รวมถึง post-training ด้วย reinforcement learning

## เปิดทั่วไปแล้ว แต่ต้องดูช่องทางจองและพื้นที่

ณ วันที่ตรวจข่าว **4 ธันวาคม 2026** ทั้งสองรุ่นเปิดผ่าน **EC2 Capacity Blocks for ML** โดย P7-VeraRubin อยู่ใน **US East (N. Virginia)** และ P7-Rubin อยู่ใน **US West (Oregon)** ประกาศยังระบุการรองรับผ่าน AWS AI Factories แต่ไม่ได้หมายความว่าลูกค้าทุกรายมีระบบติดตั้งให้ทันที

จึงต้องแยกสถานะ GA ออกจากขอบเขตภูมิภาค ข่าวนี้ไม่ได้ยืนยันการเปิด P7 ใน AWS Thailand Region หรือราคาสำหรับลูกค้าไทย

## ตัวเลขผู้ผลิตยังต้องเทียบกับงานจริง

อัตราเพิ่มพลังคำนวณและแบนด์วิดท์ข้างต้นเป็นข้อมูลจาก AWS ไม่ใช่ผลทดสอบอิสระ และไม่ได้แปลว่าทุกโมเดลจะตอบเร็วขึ้นตามอัตราเดียวกัน การประเมินต้นทุนยังต้องดูรูปแบบโมเดล การกระจายงาน และเงื่อนไข Capacity Blocks ของงานนั้น

ภาพปก: ภาพตัวอย่างวิดีโอเปิดตัว EC2 P7 ของ Amazon Web Services เป็นกราฟิกประกาศผลิตภัณฑ์ ไม่ใช่ภาพถ่ายแร็กที่ติดตั้งในประเทศไทย [วิดีโอทางการ](https://www.youtube.com/watch?v=sl_TER_HIio)
