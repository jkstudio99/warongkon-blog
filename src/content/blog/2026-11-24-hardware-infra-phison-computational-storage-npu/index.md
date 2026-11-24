---
title: "Phison เผยแนวคิด SSD มี NPU และหน่วยความจำ 64GB ย้ายงานประมวลผลเข้าไดรฟ์"
seoTitle: "Phison เผยแนวคิด SSD มี NPU และหน่วยความจำ 64GB ย้ายงานประมวลผลเข้าไดรฟ์"
description: "ติดตามสถาปัตยกรรม Computational Storage จาก SC26 ซึ่ง Phison ระบุว่ายังพัฒนาอยู่ พร้อมแยกตัวเลขลดการย้ายข้อมูลออกจากความเร็วแอป"
pubDate: "2026-11-24"
tags: ["Hardware Infrastructure"]
coverImage: "./cover.png"
---

Phison เปิดรายละเอียดสถาปัตยกรรม Computational Storage ที่รวม NPU และหน่วยความจำ 64GB ไว้กับไดรฟ์ ในประกาศวันที่ 17 พฤศจิกายน 2026 ที่งาน SC26 เมืองชิคาโก ก่อนมีรายงานติดตามช่วงวันที่ 20–21 พฤศจิกายน ประเด็นที่ตรวจสอบ ณ วันที่ 24 พฤศจิกายน 2026 คือการย้ายงานไปใกล้ข้อมูล โดยหลายผลิตภัณฑ์และฟีเจอร์ในประกาศยังอยู่ระหว่างพัฒนา [ประกาศ Phison](https://www.phison.com/sc26-phison-unveils-three-next-generation-storage-innovations-for-the-new-compute-era/) และ [รายงาน Tom’s Hardware วันที่ 20 พฤศจิกายน](https://www.tomshardware.com/pc-components/ssds/phison-details-ssd-with-a-built-in-npu-and-64gb-of-memory-that-supports-pytorch-and-llama-cpp-running-on-the-drive-second-design-merges-fast-pslc-cache-and-qlc-capacity-behind-one-controller?type=Enterprise)

## ประมวลผลก่อนส่งกลับเครื่องหลัก

แนวคิดของ Phison คือให้ไดรฟ์สแกนและประมวลผลข้อมูลพร้อมกัน แล้วคืนเฉพาะผลที่เกี่ยวข้อง บริษัทระบุ NPU ที่ 36,800 DMIPS หน่วยความจำ 64GB และแบนด์วิดท์หน่วยความจำ 130GB/s พร้อมรองรับเฟรมเวิร์กอย่าง PyTorch, vLLM, OpenVINO และ llama.cpp ทั้งนี้ 64GB เป็นหน่วยความจำของระบบประมวลผล ไม่ใช่ความจุเก็บไฟล์ของ SSD

คำกล่าวอ้างว่าลดการย้ายข้อมูลได้ 10–100 เท่าจำกัดอยู่กับงานที่เหมาะสม และเป็นข้อมูลจากผู้ผลิต ไม่ควรแปลงเป็นข้อสรุปว่าแอปทุกชนิดหรือการอนุมาน AI จะเร็วขึ้นในอัตราเดียวกัน

## แยกจากคอนโทรลเลอร์ X3

ประกาศเดียวกันยังพูดถึง X3 สำหรับ PCIe Gen6 และ Mixed Media ที่รวม pSLC กับ QLC แต่ไม่ได้ยืนยันว่าสถาปัตยกรรม NPU ใช้ X3 ผู้อ่านจึงควรติดตามสเปกผลิตภัณฑ์จริงและกำหนดส่งมอบต่อไป แทนการนำรายละเอียดสามโครงการมารวมเป็น SSD รุ่นเดียว

ภาพปกเป็นอาร์ตเวิร์กของ Phison สำหรับประกาศนวัตกรรมจัดเก็บข้อมูลทั้งสามรายการโดยตรง ไม่ใช่ภาพถ่าย SSD รุ่นวางขาย
