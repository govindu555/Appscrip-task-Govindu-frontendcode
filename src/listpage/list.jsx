import { useEffect, useState } from "react";
import "./list.css"
import { BsHeart } from "react-icons/bs";
import { BsPerson } from "react-icons/bs";
import { BsSearch } from "react-icons/bs";
import { BsSuitcase2 } from "react-icons/bs";
import { BsChevronDown } from "react-icons/bs";
import { BsChevronLeft } from "react-icons/bs";
import { BsChevronRight } from "react-icons/bs";
import { BsCCircle } from "react-icons/bs";
import { BsChevronUp } from "react-icons/bs";
import { BsInstagram } from "react-icons/bs";
import { BsLinkedin } from "react-icons/bs";
import axios from 'axios'

const ListPage=()=>{

    const [filterhide,setFilterhide]=useState(true)

    const [checkhide1,setCheckhide1]=useState(false)
    const [checkhide2,setCheckhide2]=useState(false)
    const [checkhide3,setCheckhide3]=useState(false)
    const [checkhide4,setCheckhide4]=useState(false)
    const [checkhide5,setCheckhide5]=useState(false)
    const [checkhide6,setCheckhide6]=useState(false)
    const [checkhide7,setCheckhide7]=useState(false)
    const [checkhide8,setCheckhide8]=useState(false)


    const [items,setItems]=useState([])
    
    useEffect(()=>{
          secondFun()
    },[])

    async function secondFun(){
            const data=await axios.get("https://appscrip-task-govindu-backendcode.onrender.com/items")
            setItems(data.data)
    }

    function filterfun(){
                setFilterhide(!filterhide)
                let element=document.getElementById("item")
                if(filterhide==true){
                   element.classList.add("listitems2")
                }
                else{
                   element.classList.remove("listitems2")
                }
    }

    function checkfun1(){
        setCheckhide1(!checkhide1)
    }

     function checkfun2(){
        setCheckhide2(!checkhide2)
    }

     function checkfun3(){
        setCheckhide3(!checkhide3)
    }

     function checkfun4(){
        setCheckhide4(!checkhide4)
    }

     function checkfun5(){
        setCheckhide5(!checkhide5)
    }

     function checkfun6(){
        setCheckhide6(!checkhide6)
    }

     function checkfun7(){
        setCheckhide7(!checkhide7)
    }

     function checkfun8(){
        setCheckhide8(!checkhide8)
    }

    return(
        <div className="main">
            <div className="main2">
                <div className="item1">
                    <img className="logoimg" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS14k0g1VivDW9tf19wSYkykUzA25u_WaUiXw&s" alt="logo"/>
                    <h2 className="logo">LOGO</h2>
                    <div className="icons">
                      <BsSearch className="icon"/>
                      <BsHeart className="icon"/>
                      <BsSuitcase2 className="icon"/>
                      <BsPerson className="icon icon2"/>
                      <span className="icon icon1">ENG <BsChevronDown /></span>
                    </div>
                </div>
                <div className="item2">
                    <h1 className="option">SHOP</h1>
                    <h1 className="option">SKILLS</h1>
                    <h1 className="option">STORIES</h1>
                    <h1 className="option">ABOUT</h1>
                    <h1 className="option">CONTACT US</h1>
                </div>
                <hr/>
                <div className="item3">
                   <h2 className="head">DISCOVER OUR PRODUCTS</h2>
                   <p className="phera">Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus<br/>scelerisque. Dolor integer scelerisque nibh amet mi ut elementum dolor</p>
                </div>
                <hr/>
                <div className="item4">
                    <div>
                        <span className="number">{items.length} ITEMS</span>
                        <span className="filter" onClick={filterfun}>{filterhide?<><BsChevronLeft /> HIDE FILTER</>:<><BsChevronRight /> SHOW FILTER</>}</span>
                    </div>
                    <div>
                        <select className="list">
                            <option>RECOMMENDED</option>
                            <option>NEWEST FIRST</option>
                            <option>POPULAR</option>
                            <option>PRICE : HIGH TO LOW</option>
                            <option>PRICE : LOW TO HIGH</option>
                        </select>
                    </div>
                </div>
                <hr/>
                <div className="item5">
                     {filterhide && (<div className="part1">
                        <div className="side2">
                            <input id="touch" type="checkbox"/>
                            <label className="mainhead" for="touch">CUSTOMIZBLE</label>
                        </div>
                        <hr/>
                        <div>
                           <h1 className="sideitem" onClick={checkfun1}>IDEAL FOR {checkhide1?<BsChevronDown className="sideicon"/>:<BsChevronUp className="sideicon"/>}</h1>
                           <p>All</p>
                           {checkhide1 &&(<div>
                              <div className="sides">
                                <input id="touch_a" className="check" type="checkbox"/>
                                <label className="side" for="touch_a">Men</label>
                              </div>
                              <div className="sides">
                                <input id="touch_b" className="check" type="checkbox"/>
                                <label className="side" for="touch_b">Women</label>
                              </div>
                              <div className="sides">
                                <input id="touch_c" className="check" type="checkbox"/>
                                <label className="side" for="touch_c">Baby & Kids</label>
                              </div>
                           </div>)}
                        </div>
                        <hr/>
                        <div>
                           <h1 className="sideitem" onClick={checkfun2}>OCCASION {checkhide2?<BsChevronDown className="sideicon"/>:<BsChevronUp className="sideicon"/>}</h1>
                           <p>All</p>
                           {checkhide2 &&(<div>
                              <div className="sides">
                                <input id="touch_a1" className="check" type="checkbox"/>
                                <label className="side" for="touch_a1">Men</label>
                              </div>
                              <div className="sides">
                                <input id="touch_b1" className="check" type="checkbox"/>
                                <label className="side" for="touch_b1">Women</label>
                              </div>
                              <div className="sides">
                                <input id="touch_c1" className="check" type="checkbox"/>
                                <label className="side" for="touch_c1">Baby & Kids</label>
                              </div>
                           </div>)}
                        </div>
                        <hr/>
                        <div>
                           <h1 className="sideitem" onClick={checkfun3}>WORK {checkhide3?<BsChevronDown className="sideicon1"/>:<BsChevronUp className="sideicon1"/>}</h1>
                           <p>All</p>
                           {checkhide3 &&(<div>
                              <div className="sides">
                                <input id="touch_a2" className="check" type="checkbox"/>
                                <label className="side" for="touch_a2">Men</label>
                              </div>
                              <div className="sides">
                                <input id="touch_b2" className="check" type="checkbox"/>
                                <label className="side" for="touch_b2">Women</label>
                              </div>
                              <div className="sides">
                                <input id="touch_c2" className="check" type="checkbox"/>
                                <label className="side" for="touch_c2">Baby & Kids</label>
                              </div>
                           </div>)}
                        </div>
                        <hr/>
                        <div>
                           <h1 className="sideitem" onClick={checkfun4}>FABRIC {checkhide4?<BsChevronDown className="sideicon2"/>:<BsChevronUp className="sideicon2"/>}</h1>
                           <p>All</p>
                           {checkhide4 &&(<div>
                              <div className="sides">
                                <input id="touch_a3" className="check" type="checkbox"/>
                                <label className="side" for="touch_a3">Men</label>
                              </div>
                              <div className="sides">
                                <input id="touch_b3" className="check" type="checkbox"/>
                                <label className="side" for="touch_b3">Women</label>
                              </div>
                              <div className="sides">
                                <input id="touch_c3" className="check" type="checkbox"/>
                                <label className="side" for="touch_c3">Baby & Kids</label>
                              </div>
                           </div>)}
                        </div>
                        <hr/>
                        <div>
                           <h1 className="sideitem" onClick={checkfun5}>SEGMENT {checkhide5?<BsChevronDown className="sideicon3"/>:<BsChevronUp className="sideicon3"/>}</h1>
                           <p>All</p>
                           {checkhide5 &&(<div>
                              <div className="sides">
                                <input id="touch_a4" className="check" type="checkbox"/>
                                <label className="side" for="touch_a4">Men</label>
                              </div>
                              <div className="sides">
                                <input id="touch_b4" className="check" type="checkbox"/>
                                <label className="side" for="touch_b4">Women</label>
                              </div>
                              <div className="sides">
                                <input id="touch_c4" className="check" type="checkbox"/>
                                <label className="side" for="touch_c4">Baby & Kids</label>
                              </div>
                           </div>)}
                        </div>
                        <hr/>
                        <div>
                           <h1 className="sideitem" onClick={checkfun6}>SUITABLE FOR {checkhide6?<BsChevronDown className="sideicon4"/>:<BsChevronUp className="sideicon4"/>}</h1>
                           <p>All</p>
                           {checkhide6 &&(<div>
                              <div className="sides">
                                <input id="touch_a5" className="check" type="checkbox"/>
                                <label className="side" for="touch_a5">Men</label>
                              </div>
                              <div className="sides">
                                <input id="touch_b5" className="check" type="checkbox"/>
                                <label className="side" for="touch_b5">Women</label>
                              </div>
                              <div className="sides">
                                <input id="touch_c5" className="check" type="checkbox"/>
                                <label className="side" for="touch_c5">Baby & Kids</label>
                              </div>
                           </div>)}
                        </div>
                        <hr/>
                        <div>
                           <h1 className="sideitem" onClick={checkfun7}>RAW MATERIALS {checkhide7?<BsChevronDown className="sideicon5"/>:<BsChevronUp className="sideicon5"/>}</h1>
                           <p>All</p>
                           {checkhide7 &&(<div>
                              <div className="sides">
                                <input id="touch_a6" className="check" type="checkbox"/>
                                <label className="side" for="touch_a6">Men</label>
                              </div>
                              <div className="sides">
                                <input id="touch_b6" className="check" type="checkbox"/>
                                <label className="side" for="touch_b6">Women</label>
                              </div>
                              <div className="sides">
                                <input id="touch_c6" className="check" type="checkbox"/>
                                <label className="side" for="touch_c6">Baby & Kids</label>
                              </div>
                           </div>)}
                        </div>
                        <hr/>
                        <div>
                           <h1 className="sideitem" onClick={checkfun8}>PATTERN {checkhide8?<BsChevronDown className="sideicon6"/>:<BsChevronUp className="sideicon6"/>}</h1>
                           <p>All</p>
                           {checkhide8 &&(<div>
                              <div className="sides">
                                <input id="touch_a7" className="check" type="checkbox"/>
                                <label className="side" for="touch_a7">Men</label>
                              </div>
                              <div className="sides">
                                <input id="touch_b7" className="check" type="checkbox"/>
                                <label className="side" for="touch_b7">Women</label>
                              </div>
                              <div className="sides">
                                <input id="touch_c7" className="check" type="checkbox"/>
                                <label className="side" for="touch_c7">Baby & Kids</label>
                              </div>
                           </div>)}
                        </div>
                        <hr/>
                     </div>)}
                     <div className="part2">
                            <div id="item" className="listitems">
                                {items.map(item=>(
                                    <div className="listitems1">
                                        <img className="image" src={item.image} alt="Image"/>
                                        <h1 className="tittle">{item.tittle}</h1>
                                        <p className="description">{item.description}<label><BsHeart className="icon2"/></label></p>
                                    </div>
                                ))}
                            </div>
                     </div>
                </div>
                <div className="item6">
                     <div className="lastpart1">
                       <div>
                          <h2 className="lastitem">BE THE FIRST TO KNOW</h2>
                          <p className="lastitem1">Sign up for updates from metta muse.</p>
                          <input className="lastinput" type="text" placeholder="Enter Your e-mail..."/>
                          <button className="lastbutton">SUBSCRIBE</button>
                       </div>
                       <div>
                        <h2 className="lastitem">CONTACT US</h2>
                        <p className="lastitem1">+44 221 133 5360</p>
                        <p className="lastitem1">customercare@mettamuse.com</p>
                        <h2 className="lastitem2">CURRENCY</h2>
                        <div><img className="lastimg" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTTMyof6hKMx4D4iS5OHFyoCv60IEK3-oQ1A&s" alt="INDIA"/><span className="lastdot">.</span><label> RUPEE</label></div>
                        <p className="lastitem1">Transactions will be completed in Euros and a currency reference is available on hover.</p>
                       </div>
                     </div>
                     <hr className="line"/>
                     <div className="lastpart2">
                       <div>
                         <h2 className="lastitem">metta muse</h2>
                         <p className="lastitem3">About Us</p>
                         <p className="lastitem3">Stories</p>
                         <p className="lastitem3">Artisans</p>
                         <p className="lastitem3">Boutiques</p>
                         <p className="lastitem3">Contact Us</p>
                         <p className="lastitem3">EU Compliances Docs</p>
                       </div>
                       <div>
                        <h2 className="lastitem">QUICK LINKS</h2>
                        <p className="lastitem3">Orders & Shipping</p>
                        <p className="lastitem3">Join/Login as a Seller</p>
                        <p className="lastitem3">Payment & Pricing</p>
                        <p className="lastitem3">Return & Refunds</p>
                        <p className="lastitem3">FAQs</p>
                        <p className="lastitem3">Privacy Policy</p>
                        <p className="lastitem3">Terms & Conditions</p>
                       </div>
                       <div>
                        <h2 className="lastitem">FOLLOW US</h2>
                        <div className="lasticon2">
                          <div className="lasticon1"><BsInstagram className="lasticon"/></div><div className="lasticon1"><BsLinkedin className="lasticon"/></div>
                        </div>
                        <h2 className="lastitem">metta muse ACCEPTS</h2>
                        <img className="lastimg1" src="https://lh3.googleusercontent.com/-HMMzVNh69gL0SsLMReGytn-Wf10oFHBOO05oixe5pKe5762nCu8YGadIHQ2xj5wGW4irBS_eUZ3riQhsl63THzhkMjJYx43mzBa2Z7Wf8NNGT4HicbO=w1200-l80-sg-rj" alt="gpay"/>
                        <img className="lastimg1" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPMEm-efiVHsW0NsLe3lZ7lixMo3vJhGhO0w&s" alt="pay"/>
                        <img className="lastimg1" src="https://e7.pngegg.com/pngimages/161/658/png-clipart-blue-p-logo-paypal-logo-computer-icons-payment-system-paypal-blue-angle.png" alt="pay"/>
                        <img className="lastimg1" src="https://cdn-icons-png.flaticon.com/512/179/179431.png" alt="amex"/>
                        <img className="lastimg1" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTd6i_B54n9br5IKeLfBNgGMH8pdF3z4WaWUw&s" alt="apple"/>
                        <img className="lastimg1" src="https://1000logos.net/wp-content/uploads/2024/07/Shop-Pay-Emblem.png" alt="shop"/>
                       </div>
                     </div>
                     <div className="lastitem4">
                      <p className="lastitem1">Copyright <BsCCircle /> 2023 mettamuse. All rights reserved.</p>
                     </div>
                </div>
            </div>
        </div>
    )
}

export default ListPage;