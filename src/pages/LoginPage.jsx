////////////////////////////////////////////////////////////////////////////
/* ↓↓↓↓↓↓ •: Start : Import method from libraries of React :• ↓↓↓↓↓↓*/
////////////////////////////////////////////////////////////////////////////

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';

///////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////
///////* ↓↓↓↓↓↓ •: Start : Import src from my project :• ↓↓↓↓↓↓*///////
///////////////////////////////////////////////////////////////////////////
//
//
//
//
///////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////
////////////* ↓↓↓↓↓↓ •: Start : Variables Only :• ↓↓↓↓↓↓*////////////////
///////////////////////////////////////////////////////////////////////////
//
//
//
//
//
///////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////
//////* ↓↓↓↓↓↓ •: Start : Variables+Methods :• ↓↓↓↓↓↓*////////////////
///////////////////////////////////////////////////////////////////////////
const LoginPage = () => {

{/* ↓↓↓ เรียกใช้ Method  useState และกำหนดค่าที่ได้รับเป็น (Flase) จากนั้นเรียกใช้ตัวแปร และ FN  */}
{/* ↓↓↓ ตัวแปร และ FN นี้จะกำหนด การแสดงหน้าจอส่วน Login ว่าล็อคอินแล้วรึยัง ////////////////// */}
const [isLoggedIn, setIsLoggedIn] = useState(false);  

{/* ↓↓↓ เรียกใช้ Method  useState จากนั้นเรียกใช้ตัวแปร และ FN  ////////////////////////*/}
{/* ↓↓↓ ตัวแปร และ FN นี้จะกำหนด การแสดงหน้าจอส่วน Login โดยขึ้นเป็นชื่อ UserEmail */}
const [userEmail, setUserEmail] = useState("");

{/* ↓↓↓ เรียกใช้ Method  useForm จากนั้นเรียกใช้ FN  ////////////////////////*/}
{/* ↓↓↓  FN นี้จะกำหนด การแสดงหน้าจอส่วน Login โดยขึ้นเป็นชื่อ UserEmail */}
const { register, handleSubmit, formState: { errors }, reset } = useForm({
    mode: "onTouched" 
  });

///////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////
//////* ↓↓↓↓↓↓ •: Start : Variables+Methods+Fn :• ↓↓↓↓↓↓*////////////
///////////////////////////////////////////////////////////////////////////

{/* •••••• [ Fn : ตรวจสอบ Session กำหนด Login เป็นจริง และส่งค่า UserEmail กลับไปว่า ] •••••• /////////////////////////////////*/}
{/* ↓↓↓ เรียกใช้ Method  useEffect  ดึงข้อมูลจาก Local Storage ลงมาเก็บในตัวแปล saveUser /////////////////////////////////// */}
{/* ↓↓↓ โครงสร้างตายตัว -->localStorage.getItem('ตัวแปลที่เก็บอยู่ใน Local Storage เครื่องของเรา'); //////////////////////////// */}
{/* ↓↓↓ IF ตัวนี้จะเรียกใช้ Fn: setIsLoggedIn กำหนด True และ Fn: setUserEmail กำหนดค่า saveUser ส่งกลับไปในตัวแปลของมัน  */}
useEffect(() => {
    const savedUser = localStorage.getItem('user_session');
    if (savedUser) {
      setIsLoggedIn(true);
      setUserEmail(savedUser);
    }
  }, []);

{/* •••••• [ Fn : บันทึกค่าการกดปุ่ม Event คลิก ตอน Login ] •••••• ////////////////////////////////////////////////////////////////////*/}
{/* ↓↓↓ ประกาศตัวแปล onLogin และเรียกใช้ฟังชั่น Arrorw ไปในตัว /////////////////////////////////////////////////////////////////// */}
{/* ↓↓↓ ในฟังชั่นมีการเรียกใช้ Method : setItem โครงสร้าง localStorage.removeItem() //////////////////////////////////////////////*/}
{/* โดยรับข้อมูล 2 ตัว user_session และ data.email  และบัญทึกลงในเครื่องของเรา ////////////////////////////////////////////////// */}
{/* ↓↓↓ เรียกใช้ฟังชั่น setUserEmail และส่งค่า data.email เก็บไว้ในตัวแปรเราประกาศเอาไว้ด้านบน /////////////////////////////////// */}
{/* ↓↓↓ เรียกใช้ฟังชั่น setIsLoggedIn และส่งค่า true เก็บไว้ในตัวแปรเราประกาศเอาไว้ด้านบน  //////////////////////////////////////// */}
const onLogin = (data) => {
    localStorage.setItem('user_session', data.email);
    setUserEmail(data.email);
    setIsLoggedIn(true);
  };

{/* •••••• [ Fn : บันทึกค่าการกดปุ่ม Event คลิก ตอน Logout ] •••••• ////////////////////////////////////////////////////////////////////*/}
{/* ↓↓↓ ประกาศตัวแปล onLogout และเรียกใช้ฟังชั่น Arrorw ไปในตัว /////////////////////////////////////////////////////////////////// */}
{/* ↓↓↓ ในฟังชั่นมีการเรียกใช้ Method : removeItem โครงสร้าง localStorage.removeItem()  /////////////////////////////////////////  */}
{/*  โดยรับข้อมูล 1 ตัว user_session  และลบออกจากเครื่องของเรา ////////////////////////////////////////////////////////////////////// */}
{/* ↓↓↓ เรียกใช้ฟังชั่น setIsLoggedIn และส่งค่า falsel กลับไปยังตรงส่วนที่เราประกาศเอาไว้ด้านบน  ///////////////////////////////////// */}
{/* ↓↓↓ เรียกใช้ฟังชั่น setUserEmail และส่งค่า null กลับไปยังตรงส่วนที่เราประกาศเอาไว้ด้านบน  //////////////////////////////////////// */}
{/* ↓↓↓ เรียกใช้ฟังชั่น reset  ล้างค่าในช่อง Input ต่างๆ ของ React Hook Form  ////////////////////////////////////////////////////////// */}
const onLogout = () => {
    localStorage.removeItem('user_session');
    setIsLoggedIn(false);
    setUserEmail("");
    reset();
  };

{/* •••••• [ Fn : การแจ้งเตือน Eror กรณี Email หรือ Password มีปัญหา ] •••••• //////////////////////////////////////////////////////////*/}
{/* ↓↓↓ ประกาศตัวแปล Tailwind CSS ไปใช้งานในส่วน Return .jsx ด้านล่าง ////////////////////////////////////////////////////////////// */}
{/* ↓↓↓ ตั้งเงือนไขการแสดง Error หากมีความผิดพลาดของข้อมูล  ///////////////////////////////////////////////////////////////////////  */}
{/* ↓↓↓ ถ้ามี Error อะไรสักอันตรงตามเงื่อนไขก็จะแสดง CSS ตามนั้น ////////////////////////////////////////////////////////////////////// */}
const labelClass = "text-sm font-medium text-gray-700";
const errorClass = "text-xs text-red-600 mt-1.5 shadow-sm";
const inputClass = `w-full px-4 py-2.5 mt-1 text-sm border rounded-lg focus:outline-none focus:ring-2 transition duration-150
    ${errors.email || errors.password 
      ? 'border-red-300 focus:ring-red-200' 
      : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200'}`;



////////////////////////////////////////////////////////////////////////////
/////////* ↓↓↓↓↓↓ •: Start : .JSX of React :• ↓↓↓↓↓↓*/////////////////////
///////////////////////////////////////////////////////////////////////////

return (
    
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">

{/* //////////////////////////////////////////////////////////////////////////// */ }
{/* FN แบบย่อ ที่ตรวจสอบว่ามีค่า isLoggedIn ที่ทำการ Login เข้ามาแล้วรึยัง */ }
{/* //////////////////////////////////////////////////////////////////////////// */ }
      {isLoggedIn ? (
        
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-6 shadow-xl rounded-2xl border border-gray-100 text-center flex flex-col items-center">
            
            {/* ไอคอน User (วงกลมเทา) */}
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6 border-2 border-gray-200">
            <span className="text-4xl text-gray-400">👤</span>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-2">ยินดีต้อนรับกลับมา</h2>
            <p className="text-gray-600 mb-8 font-medium bg-gray-50 px-4 py-1.5 rounded-full border border-gray-100">
              {userEmail}
            </p>
            
            <button
              onClick={onLogout}
              className="w-full flex justify-center py-2.5 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-200 transition duration-150"
            >
              ออกจากระบบ (Logout)
            </button>
          </div>
        </div>
      ) : 

//////////////////////////////////////////////////////////////////////////// 
////////////////////////////////////////////////////////////////////////////
 ////////////////////////////////////////////////////////////////////////////    
 ////////////////////////////////////////////////////////////////////////////
///// ในกรณี isLoggedIn ไม่เป็นจริง หรือไม่ได้ทำการ Login เข้ามา ////// 
////////////////////////////////////////////////////////////////////////////   
      
      (
        <div className="sm:mx-auto sm:w-full sm:max-w-md">

          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              เข้าสู่ระบบ
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              กรุณากรอกข้อมูลเพื่อใช้งานระบบ
            </p>
          </div>

          <div className="bg-white py-10 px-6 shadow-2xl rounded-3xl border border-gray-100 sm:px-10">
            <form onSubmit={handleSubmit(onLogin)} className="space-y-6">
              <div>
                <label htmlFor="email" className={labelClass}>Username (Email)</label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <input
                    id="email"
                    type="email"
                    {...register("email", { 
                      required: "กรุณาระบุอีเมล",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "รูปแบบอีเมลไม่ถูกต้อง (ต้องมี @ และ .)"
                      }
                    })}
                    placeholder="example@mail.com"
                    className={inputClass}
                  />
                </div>
                {errors.email && <p className={errorClass}>{errors.email.message}</p>}
              </div>

              {/* ช่อง Password */}
              <div>
                <label htmlFor="password" className={labelClass}>Password</label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <input
                    id="password"
                    type="password"
                    {...register("password", { 
                      required: "กรุณาระบุรหัสผ่าน",
                      minLength: { value: 6, message: "ต้องมีความยาวอย่างน้อย 6 ตัว" },
                      pattern: {
                        value: /^[a-zA-Z0-9]+$/,
                        message: "ห้ามใช้สัญลักษณ์แปลกๆ (ใช้ได้แค่ตัวเลขและตัวอักษร)"
                      }
                    })}
                    placeholder="••••••••"
                    className={inputClass}
                  />
                </div>
                {errors.password && <p className={errorClass}>{errors.password.message}</p>}
              </div>

              {/* ปุ่ม Submit */}
              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-lg text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 transform hover:scale-[1.01]"
                >
                  เข้าสู่ระบบ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
/////////////////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////////////
 ///// Export : ส่งค่าไปยัง App.jsx ////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////// 
export default LoginPage;

////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////