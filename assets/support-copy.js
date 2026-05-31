
function copyLink(id){var u=location.origin+location.pathname+'#'+id;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(showToast,function(){prompt('Copy this link:',u);});}
function showToast(){var t=document.getElementById('toast');if(!t)return;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800);}
window.addEventListener('hashchange',function(){var el=document.getElementById(location.hash.slice(1));if(el&&el.tagName=='DETAILS')el.open=true;});
window.addEventListener('DOMContentLoaded',function(){if(location.hash){var el=document.getElementById(location.hash.slice(1));if(el&&el.tagName=='DETAILS'){el.open=true;el.scrollIntoView();}}});
