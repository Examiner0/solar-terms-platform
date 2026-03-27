@echo off
chcp 65001 >nul
echo ========================================
echo    二十四节气数据库初始化脚本
echo ========================================
echo.

set /p DB_USER="请输入MySQL用户名 (默认root): "
if "%DB_USER%"=="" set DB_USER=root

set /p DB_PASS="请输入MySQL密码: "

echo.
echo [1/3] 正在创建数据库和表结构...
mysql -u %DB_USER% -p%DB_PASS% < ..\database\database_schema.sql
if %errorlevel% neq 0 (
    echo ❌ 建表失败，请检查MySQL连接信息
    pause
    exit /b 1
)
echo ✅ 数据库和表结构创建成功

echo.
echo [2/3] 正在插入数据...
mysql -u %DB_USER% -p%DB_PASS% < ..\database\database_insert_scripts.sql
if %errorlevel% neq 0 (
    echo ❌ 数据插入失败
    pause
    exit /b 1
)
echo ✅ 数据插入成功

echo.
echo [3/3] 正在验证数据...
mysql -u %DB_USER% -p%DB_PASS% -e "USE solar_terms_db; SELECT COUNT(*) as '节气数量' FROM solar_terms; SELECT COUNT(*) as '物候数量' FROM phenology; SELECT COUNT(*) as '饮食习俗数量' FROM diet_customs; SELECT COUNT(*) as '诗词数量' FROM poetry;"
if %errorlevel% neq 0 (
    echo ❌ 数据验证失败
    pause
    exit /b 1
)
echo ✅ 数据验证成功

echo.
echo ========================================
echo    🎉 数据库初始化完成！
echo ========================================
echo.
echo 接下来请：
echo 1. 复制 .env.example 为 .env
echo 2. 修改 .env 中的数据库密码
echo 3. 运行 npm run test-db 测试连接
echo 4. 运行 npm run dev 启动服务
echo.
pause
