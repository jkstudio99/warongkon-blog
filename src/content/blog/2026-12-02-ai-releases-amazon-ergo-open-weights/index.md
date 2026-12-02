---
title: "AI Releases: Amazon เปิด Ergo โมเดล 1.1T พร้อมน้ำหนักดาวน์โหลดและบริบท 1M"
seoTitle: "AI Releases: Amazon เปิด Ergo โมเดล 1.1T พร้อมน้ำหนักดาวน์โหลดและบริบท 1M"
description: "Ergo เปิดตัว 1 ธันวาคม ใช้ MoE 55B active ต่อโทเค็น ราคา Bedrock อินพุต $1 เอาต์พุต $3 ต่อล้านโทเค็น ส่วน Turbo 2,200 tokens/s ยัง limited preview"
pubDate: "2026-12-02"
tags: ["AI Releases"]
coverImage: "./cover.jpg"
---

**Amazon เปิดตัว Ergo เมื่อวันที่ 1 ธันวาคม 2026** เป็นโมเดล reasoning แบบ open weights สำหรับงานเขียนซอฟต์แวร์และเอเจนต์ที่ทำงานหลายขั้น ประกาศมาจากทีม Amazon Frontier Model Research ในช่วง AWS re:Invent และ Reuters รายงานการเปิดตัวในวันเดียวกัน [ประกาศ Amazon](https://www.aboutamazon.com/amazon-ergo) และ [Reuters](https://www.investing.com/news/stock-market-news/amazon-unveils-new-openweight-ai-model-faster-chip-at-annual-conference-5059340)

## 1.1 ล้านล้านพารามิเตอร์ ใช้งาน 55 พันล้านต่อโทเค็น

Ergo ใช้สถาปัตยกรรม **mixture-of-experts หรือ MoE** มีพารามิเตอร์รวม **1.1 ล้านล้าน** แต่เปิดใช้งานประมาณ **55 พันล้านต่อโทเค็น** รองรับบริบท **1 ล้านโทเค็น** และเอาต์พุตสูงสุด 128,000 โทเค็นตามสเปกผู้พัฒนา ตัวเลข active ไม่ใช่ขนาดน้ำหนักทั้งหมดที่ต้องจัดเก็บเมื่อรันเอง [สเปก AWS](https://aws.amazon.com/products/ergo/)

## ความเร็วปกติกับ Turbo มีสถานะต่างกัน

Amazon ระบุว่า Ergo บน Bedrock ซึ่งให้บริการด้วย Trainium3 สร้างเอาต์พุตได้ **มากกว่า 400 โทเค็นต่อวินาที** ส่วน **Turbo บนระบบ Trainium3 ร่วมกับชิป SRAM ของ Trainium3SR** ทำได้ถึง **2,200 โทเค็นต่อวินาที**

ทั้งสองเป็นคำกล่าวและผลทดสอบของ Amazon ไม่ใช่การรับประกันความเร็วสำหรับทุกคำขอ ความยาวบริบท ภาระระบบ และรูปแบบงานอาจส่งผลต่อความเร็วที่ผู้ใช้ได้รับ ที่สำคัญคือ **Turbo เปิดเพียง limited preview และยังไม่ประกาศราคา** ไม่ควรนำความเร็ว Turbo ไปจับคู่กับราคามาตรฐานแล้วอ้างว่าใช้ได้ทั่วไป

## ราคาที่เผยแพร่เป็นของบริการมาตรฐาน

หน้า AWS ระบุราคาต่อล้านโทเค็นเป็น **อินพุต 1 ดอลลาร์ เอาต์พุต 3 ดอลลาร์ และ cached input 0.03 ดอลลาร์** ผู้ใช้ต้องแยกโทเค็นแต่ละประเภทเมื่อประมาณค่าใช้จ่าย ความเร็วในการสร้างข้อความเพียงอย่างเดียวยังไม่บอกต้นทุนจนจบงาน เพราะเอเจนต์อาจเรียกโมเดลและเครื่องมือหลายรอบ

## น้ำหนักเปิดให้ดาวน์โหลดแล้ว

มีคลังทางการ **Amazon-FMR/Ergo บน Hugging Face** พร้อมไฟล์และแนวทางรันด้วย vLLM หรือ SGLang โดย model card ระบุใบอนุญาต **amazon-ergo-open-weight-license** จึงควรอ่านสิทธิและเงื่อนไขนั้นโดยตรง ไม่เหมารวมว่าการเปิดน้ำหนักเท่ากับใบอนุญาต MIT หรือการเปิดข้อมูลฝึกทั้งหมด [คลังโมเดลทางการ](https://huggingface.co/Amazon-FMR/Ergo)

AWS ประกาศว่าโมเดลมาตรฐานพร้อมให้บริการบน Bedrock ผ่าน US และ Global cross-Region inference ขณะที่ Turbo ยังเป็นพรีวิวจำกัด การมีเส้นทาง Global ไม่ใช่หลักฐานว่ารันใน Region กรุงเทพฯ หรือบัญชีไทยทุกบัญชีใช้ได้ บทความนี้จึงไม่ยืนยันความพร้อมใช้ในประเทศไทย [ประกาศความพร้อมใช้จาก AWS](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/)

ภาพปก: ภาพเปิดตัว Introducing Amazon Ergo จาก Amazon โดยตรง
