print("=== PROGRAM LOGIN SEDERHANA ===")

username_benar = "admin"
password_benar = "12345"

username = input("Masukkan username: ")
password = input("Masukkan password: ")

if username == username_benar and password == password_benar:
    print("Login berhasil! Selamat datang,", username)
else:
    print("Login gagal! Username atau password salah.")
