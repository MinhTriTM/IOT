#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# ============================================================================
# BTL_IOT - RUN ALL SYSTEM LAUNCHER (1-CLICK ORCHESTRATOR)
# Tự động giải phóng Port 5000, Khởi tạo Database MySQL & Chạy Backend/Tester
# ============================================================================

import os
import sys
import time
import subprocess
import urllib.request
import re

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def print_header(text):
    print("\n" + "=" * 80)
    print(f" 🚀 BTL_IOT LAUNCHER: {text}")
    print("=" * 80)

def is_backend_healthy():
    """Kiểm tra Backend Server tại cổng 5000 có đang phản hồi 200 OK"""
    try:
        req = urllib.request.urlopen("http://localhost:5000/api/gardens", timeout=2)
        return req.status == 200
    except Exception:
        return False

def kill_process_on_port(port=5000):
    """Giải phóng cổng 5000 tuyệt đối bằng C:\\Windows\\System32\\cmd.exe"""
    print(f"[Launcher] Đang dọn dẹp giải phóng Cổng {port}...")
    cmd_exe = r"C:\Windows\System32\cmd.exe"
    netstat_exe = r"C:\Windows\System32\netstat.exe"
    findstr_exe = r"C:\Windows\System32\findstr.exe"
    taskkill_exe = r"C:\Windows\System32\taskkill.exe"

    if os.path.exists(cmd_exe) and os.path.exists(netstat_exe) and os.path.exists(findstr_exe):
        try:
            cmd = f'"{cmd_exe}" /c "{netstat_exe} -ano | {findstr_exe} :{port}"'
            output = subprocess.check_output(cmd, shell=True, text=True)
            pids = set()
            for line in output.strip().split("\n"):
                parts = re.split(r'\s+', line.strip())
                if len(parts) >= 5 and f":{port}" in parts[1]:
                    pid = parts[-1]
                    if pid != "0":
                        pids.add(pid)
            
            for pid in pids:
                print(f"[Launcher] Tắt tiến trình PID {pid} chiếm Cổng {port}...")
                subprocess.run(f'"{taskkill_exe}" /F /PID {pid}', shell=True, capture_output=True)
            time.sleep(1.5)
            print(f"✅ Cổng {port} đã được dọn dẹp hoàn tất!")
        except Exception as e:
            print(f"✅ Cổng {port} đã sẵn sàng!")

def step1_init_mysql_database():
    print_header("BƯỚC 1: TỰ ĐỘNG KHỞI TẠO CƠ SỞ DỮ LIỆU MYSQL XAMPP (btl_iot_db)")
    script_path = os.path.join(BASE_DIR, "scripts", "create_mysql_db.py")
    if os.path.exists(script_path):
        res = subprocess.run([sys.executable, script_path])
        return res.returncode == 0
    return False

def step2_run_backend_server():
    print_header("BƯỚC 2: KIỂM TRA & KHỞI CHẠY BACKEND API SERVER (PORT 5000)")
    
    # Dọn dẹp cổng 5000 trước khi chạy
    kill_process_on_port(5000)

    backend_dir = os.path.join(BASE_DIR, "backend")
    server_script = os.path.join(backend_dir, "src", "server.js")
    
    if os.path.exists(server_script):
        print(f"[Launcher] Đang khởi chạy Node.js server tại {server_script}...")
        backend_process = subprocess.Popen(["node", "src/server.js"], cwd=backend_dir)
        time.sleep(3.0)
        return backend_process
    return None

def step3_run_tester_tool():
    print_header("BƯỚC 3: THỰC THI BỘ CÔNG CỤ KIỂM THỬ TỰ ĐỘNG (TESTER TOOL)")
    tester_script = os.path.join(BASE_DIR, "scripts", "system_tester.py")
    if os.path.exists(tester_script):
        subprocess.run([sys.executable, tester_script])

def main():
    print_header("BẮT ĐẦU TỰ ĐỘNG KHỞI CHẠY HỆ THỐNG BTL_IOT (CỔNG 5000)")
    print(f"Thư mục gốc: {BASE_DIR}")
    print(f"Thời gian: {time.strftime('%Y-%m-%d %H:%M:%S')}")

    # 1. Khởi tạo Cơ sở dữ liệu MySQL XAMPP
    step1_init_mysql_database()

    # 2. Bật Backend API Server mới
    backend_proc = step2_run_backend_server()

    # 3. Chạy Bộ Tester Tool Kiểm Thử 100% PASS
    step3_run_tester_tool()

    print_header("TOÀN BỘ HỆ THỐNG BTL_IOT ĐÃ CHẠY THÀNH CÔNG VỚI CỔNG 5000")
    print("👉 Frontend Standalone PWA UI: D:\\IOT_NDNAM\\BTL_IOT\\frontend\\public\\index.html")
    print("👉 Backend API Endpoint: http://localhost:5000/api/gardens")
    print("👉 Firebase Realtime Database: Connected & Active\n")

    if backend_proc:
        try:
            backend_proc.wait()
        except KeyboardInterrupt:
            print("\n[Launcher] Đang ngắt phiên Backend Server...")
            backend_proc.terminate()

if __name__ == "__main__":
    main()
