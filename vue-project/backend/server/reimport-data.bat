@echo off
chcp 65001 >nul
echo ========================================
echo    重新导入数据库数据
echo ========================================
echo.

set DB_USER=root
set DB_PASS=loveyouwz13.
set DB_NAME=solar_terms_db

echo [1/2] 正在清空旧数据...
mysql -u %DB_USER% -p%DB_PASS% -e "SET FOREIGN_KEY_CHECKS = 0; TRUNCATE TABLE phenology; TRUNCATE TABLE diet_customs; TRUNCATE TABLE poetry; TRUNCATE TABLE solar_terms; SET FOREIGN_KEY_CHECKS = 1;" %DB_NAME%
if %errorlevel% neq 0 (
    echo ❌ 清空数据失败
    pause
    exit /b 1
)
echo ✅ 旧数据清空成功

echo.
echo [2/2] 正在插入新数据...
mysql -u %DB_USER% -p%DB_PASS% %DB_NAME% < ..\database\database_insert_scripts.sql
if %errorlevel% neq 0 (
    echo ❌ 数据插入失败
    pause
    exit /b 1
)
echo ✅ 数据插入成功

echo.
echo 正在验证数据...
mysql -u %DB_USER% -p%DB_PASS% -e "SELECT COUNT(*) as '节气数量' FROM solar_terms; SELECT COUNT(*) as '物候数量' FROM phenology; SELECT COUNT(*) as '饮食习俗数量' FROM diet_customs; SELECT COUNT(*) as '诗词数量' FROM poetry;" %DB_NAME%

echo.
echo ========================================
echo    🎉 数据导入完成！
echo ========================================
echo.
pause
