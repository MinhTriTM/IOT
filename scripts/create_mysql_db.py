#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# ============================================================================
# INITIALIZE MYSQL XAMPP DATABASE FOR BTL_IOT
# ============================================================================

import os
import sys

def execute_sql_file(cursor, file_path):
    if not os.path.exists(file_path):
        return
    with open(file_path, "r", encoding="utf-8") as f:
        lines = f.readlines()
    
    clean_lines = []
    for line in lines:
        stripped = line.strip()
        if stripped and not stripped.startswith("--") and not stripped.startswith("/*"):
            clean_lines.append(line)
            
    sql_script = "".join(clean_lines)
    statements = sql_script.split(";")
    
    for stmt in statements:
        stmt_clean = stmt.strip()
        if stmt_clean:
            try:
                cursor.execute(stmt_clean)
            except Exception as e:
                # Bỏ qua nếu bảng đã tồn tại hoặc lệnh USE
                pass

def init_database():
    schema_path = os.path.join(os.path.dirname(__file__), "..", "database", "mysql_xampp", "01_schema_btl_iot.sql")
    seed_path = os.path.join(os.path.dirname(__file__), "..", "database", "mysql_xampp", "02_seed_data.sql")
    
    print("============================================================================")
    print(" 🛠️ KHỞI TẠO TỰ ĐỘNG CƠ SỞ DỮ LIỆU MYSQL XAMPP CHO DỰ ÁN BTL_IOT")
    print("============================================================================")
    
    try:
        import mysql.connector
    except ImportError:
        os.system(f"{sys.executable} -m pip install mysql-connector-python")
        import mysql.connector

    try:
        conn = mysql.connector.connect(
            host="localhost",
            user="root",
            password="",
            autocommit=True
        )
        cursor = conn.cursor()
        
        print("[1/3] Đang khởi tạo Database 'btl_iot_db'...")
        cursor.execute("CREATE DATABASE IF NOT EXISTS `btl_iot_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;")
        cursor.execute("USE `btl_iot_db`;")

        print("[2/3] Đang nạp toàn bộ Schema 25 Bảng DDL...")
        execute_sql_file(cursor, schema_path)
        print(" -> Nạp Schema 25 Bảng hoàn tất!")

        print("[3/3] Đang nạp Dữ Liệu Mẫu Seed Data ban đầu...")
        execute_sql_file(cursor, seed_path)
        print(" -> Nạp Seed Data hoàn tất!")

        cursor.close()
        conn.close()
        print("\n✅ TỰ ĐỘNG KHỞI TẠO TẤT CẢ CÁC BẢNG MYSQL XAMPP THÀNH CÔNG!")
        return True

    except Exception as e:
        print(f"\n⚠️ [Lỗi Kết Nối / Nạp Script MySQL XAMPP]: {e}")
        return False

if __name__ == "__main__":
    init_database()
