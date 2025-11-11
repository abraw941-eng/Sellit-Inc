
  
    // Simple client-side logic — adapt to your stack
    (function(){
      const form = document.getElementById('forgotForm');
      const email = document.getElementById('email');
      const feedback = document.getElementById('feedback');
      const submitBtn = document.getElementById('submitBtn');
      const cancelBtn = document.getElementById('cancelBtn');

      // basic email validator (not perfect, server must re-validate)
      function isValidEmail(v){
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      }

      function setFeedback(type, text){
        feedback.innerHTML = '';
        const d = document.createElement('div');
        d.className = 'msg ' + (type === 'success' ? 'success' : 'error');
        d.textContent = text;
        feedback.appendChild(d);
      }

      function clearFeedback(){ feedback.innerHTML = ''; }

      function setLoading(on){
        if(on){ submitBtn.disabled = true; submitBtn.textContent = 'Sending…'; }
        else { submitBtn.disabled = false; submitBtn.textContent = 'Send reset link'; }
      }

      cancelBtn.addEventListener('click', ()=>{
        // customize: navigate back or close modal
        window.history.back();
      });

      form.addEventListener('submit', async (e)=>{
        e.preventDefault();
        clearFeedback();
        const val = email.value.trim();
        if(!val){ setFeedback('error', 'Please enter your email address.'); email.focus(); return; }
        if(!isValidEmail(val)){ setFeedback('error','Please enter a valid email address.'); email.focus(); return; }

        setLoading(true);

        try{
          // Example: POST to your backend. Replace /api/forgot-password with your real endpoint.
          const resp = await fetch('/api/forgot-password', {
            method:'POST',
            headers:{ 'Content-Type':'application/json' },
            body: JSON.stringify({ email: val })
          });

          if(!resp.ok){
            // try to parse error message
            let data;
            try{ data = await resp.json(); } catch(err){ data = {} }
            const msg = (data && data.message) ? data.message : 'There was an error sending the reset email. Please try again later.';
            setFeedback('error', msg);
            setLoading(false);
            return;
          }

          // success
          setFeedback('success', 'If an account with that email exists, we sent a password reset email. Check your inbox (and spam).');
          // optionally disable form
          email.value = '';
          setLoading(false);
        }catch(err){
          console.error(err);
          setFeedback('error','Network error. Please check your connection and try again.');
          setLoading(false);
        }
      });

      // optional: allow Enter to submit when focus in email
      email.addEventListener('keydown', (ev)=>{
        if(ev.key === 'Enter'){
          ev.preventDefault();
          submitBtn.click();
        }
      });

    })();
  