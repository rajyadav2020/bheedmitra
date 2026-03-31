import React from 'react';
import { Link } from 'react-router-dom';

function Signup() {
  return (
    <div className="font-body min-h-screen flex flex-col items-center justify-center selection:bg-primary/30 selection:text-primary bg-background text-on-surface">
      <main className="w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden lg:rounded-xl lg:shadow-2xl lg:shadow-black/60 bg-surface-container-low min-h-[800px] my-6">
        <section className="hidden lg:flex relative flex-col justify-between p-12 bg-surface-container overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-40">
            <img className="w-full h-full object-cover grayscale contrast-125 brightness-50" data-alt="Cinematic aerial view of a futuristic smart city transit network at twilight with glowing blue data lines and high-speed train trails" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfBMIyaa5fkoXo8D7OfdkVb4xMl8vnPYlUfuu_o-DzTUTpfU7n0I_r5_KVQ4UWqTW3QnTZ3w0MBbPABDqvgi6NALar8QmcTUivXlvbqS9lcV49Odu5ImkWcJhIBGHIXeN_VkJPMzpUL0-E_1Cg8zdyy_at3oUmsqWm2E762L1zAJcWCR5Q0OxIeT-rOk8hCoXGOS9DLOUWemddrNeS748t20VlDO9R0DAQlLSTelkvSCNl8dtCy_doQ4KwHTKvIbLQ3MmjZ7AjehwN" alt="Background" />
            <div className="absolute inset-0 bg-gradient-to-tr from-surface-dim via-surface-dim/80 to-transparent"></div>
          </div>
          <div className="relative z-10">
            <Link to="/" className="inline-block cursor-pointer">
              <div className="flex items-center gap-3 mb-12">
                <span className="material-symbols-outlined text-primary text-4xl" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>dataset</span>
                <h1 className="text-2xl font-bold font-headline tracking-tight text-on-surface">BheedMitra</h1>
              </div>
            </Link>
            <div className="space-y-6">
              <h2 className="text-4xl font-extrabold font-headline leading-tight text-on-surface">
                Navigate the pulse of <br/>
                <span className="text-primary">Urban Mobility.</span>
              </h2>
              <p className="text-on-surface-variant text-lg max-w-md font-body leading-relaxed">
                Join the next generation of smart transit intelligence. Real-time crowd analytics and transit mapping at your fingertips.
              </p>
            </div>
          </div>
          <div className="relative z-10 flex flex-col gap-8">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-surface-container-highest/30 backdrop-blur-md">
                <span className="text-primary font-bold text-xl block mb-1">98%</span>
                <span className="text-label-sm text-on-surface-variant uppercase tracking-widest text-[10px]">Prediction Accuracy</span>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-highest/30 backdrop-blur-md">
                <span className="text-primary font-bold text-xl block mb-1">500+</span>
                <span className="text-label-sm text-on-surface-variant uppercase tracking-widest text-[10px]">Transit Points</span>
              </div>
            </div>
            <div className="text-on-surface-variant text-xs font-light">
              © 2024 BheedMitra. Smart Transit Intelligence Platform. Prototype Status: Alpha v1.2
            </div>
          </div>
        </section>
        <section className="flex flex-col justify-center items-center p-8 md:p-16 bg-surface-dim">
          <div className="w-full max-w-[420px] space-y-10">
            <div className="text-center lg:text-left space-y-2">
              <h3 className="text-3xl font-bold font-headline text-on-surface">Create Account</h3>
              <p className="text-on-surface-variant font-body">Get started with your smart transit profile today.</p>
            </div>
            <form className="space-y-6">
              <div className="space-y-4">
                <div className="group">
                  <label className="block text-xs font-medium text-on-surface-variant mb-2 ml-1">Full Name</label>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-4 text-outline text-lg transition-colors group-focus-within:text-primary">person</span>
                    <input className="w-full bg-surface-container-lowest border-none rounded-xl py-3.5 pl-12 pr-4 text-on-surface placeholder:text-outline/50 focus:ring-2 focus:ring-primary/30 transition-all font-body text-sm outline-none" placeholder="John Doe" type="text" />
                  </div>
                </div>
                <div className="group">
                  <label className="block text-xs font-medium text-on-surface-variant mb-2 ml-1">Email Address</label>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-4 text-outline text-lg transition-colors group-focus-within:text-primary">mail</span>
                    <input className="w-full bg-surface-container-lowest border-none rounded-xl py-3.5 pl-12 pr-4 text-on-surface placeholder:text-outline/50 focus:ring-2 focus:ring-primary/30 transition-all font-body text-sm outline-none" placeholder="name@company.com" type="email" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="group">
                    <label className="block text-xs font-medium text-on-surface-variant mb-2 ml-1">Password</label>
                    <div className="relative flex items-center">
                      <span className="material-symbols-outlined absolute left-4 text-outline text-lg transition-colors group-focus-within:text-primary">lock</span>
                      <input className="w-full bg-surface-container-lowest border-none rounded-xl py-3.5 pl-12 pr-4 text-on-surface placeholder:text-outline/50 focus:ring-2 focus:ring-primary/30 transition-all font-body text-sm outline-none" placeholder="••••••••" type="password" />
                    </div>
                  </div>
                  <div className="group">
                    <label className="block text-xs font-medium text-on-surface-variant mb-2 ml-1">Confirm</label>
                    <div className="relative flex items-center">
                      <span className="material-symbols-outlined absolute left-4 text-outline text-lg transition-colors group-focus-within:text-primary">verified_user</span>
                      <input className="w-full bg-surface-container-lowest border-none rounded-xl py-3.5 pl-12 pr-4 text-on-surface placeholder:text-outline/50 focus:ring-2 focus:ring-primary/30 transition-all font-body text-sm outline-none" placeholder="••••••••" type="password" />
                    </div>
                  </div>
                </div>
                <div className="pt-2">
                  <label className="block text-xs font-medium text-on-surface-variant mb-3 ml-1">Account Role</label>
                  <div className="flex p-1 bg-surface-container-lowest rounded-xl gap-1">
                    <button className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-surface-container-high text-primary font-medium text-sm transition-all border border-primary/10" type="button">
                      <span className="material-symbols-outlined text-sm">directions_walk</span>
                      Passenger
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-on-surface-variant hover:bg-surface-variant/20 font-medium text-sm transition-all" type="button">
                      <span className="material-symbols-outlined text-sm">admin_panel_settings</span>
                      Admin
                    </button>
                  </div>
                </div>
                <div className="group hidden">
                  <label className="block text-xs font-medium text-on-surface-variant mb-2 ml-1">Organization / Metro Authority</label>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-4 text-outline text-lg transition-colors group-focus-within:text-primary">corporate_fare</span>
                    <input className="w-full bg-surface-container-lowest border-none rounded-xl py-3.5 pl-12 pr-4 text-on-surface placeholder:text-outline/50 focus:ring-2 focus:ring-primary/30 transition-all font-body text-sm outline-none" placeholder="e.g. London Underground" type="text" />
                  </div>
                </div>
              </div>
              <div className="space-y-4 pt-4">
                <button className="w-full bg-gradient-to-br from-primary to-primary-container text-on-primary-fixed font-bold py-4 rounded-xl shadow-lg shadow-primary/10 hover:shadow-primary/20 hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group" type="submit">
                  Create Account
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>
                <div className="relative flex items-center py-2">
                  <div className="flex-grow border-t border-outline-variant/20"></div>
                  <span className="flex-shrink mx-4 text-outline text-[10px] uppercase tracking-widest font-medium">Or register with</span>
                  <div className="flex-grow border-t border-outline-variant/20"></div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <button className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-surface-container-lowest border border-outline-variant/10 hover:bg-surface-variant/20 transition-all" type="button">
                    <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.908 3.152-1.808 4.052-1.152 1.152-2.952 2.392-5.96 2.392-4.792 0-8.464-3.864-8.464-8.624s3.672-8.624 8.464-8.624c2.592 0 4.536 1.024 5.928 2.344l2.336-2.336c-2.104-2.024-4.832-3.184-8.264-3.184-6.624 0-12 5.376-12 12s5.376 12 12 12c3.576 0 6.264-1.176 8.368-3.352 2.16-2.16 2.848-5.216 2.848-7.656 0-.72-.064-1.4-.184-2.048h-11.032z" fill="#EA4335"></path></svg>
                    <span className="text-xs font-semibold">Google</span>
                  </button>
                  <button className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-surface-container-lowest border border-outline-variant/10 hover:bg-surface-variant/20 transition-all" type="button">
                    <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.011-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" fill="#dfe2ec"></path></svg>
                    <span className="text-xs font-semibold">GitHub</span>
                  </button>
                </div>
              </div>
            </form>
            <div className="text-center pt-2">
              <p className="text-on-surface-variant text-sm font-body">
                Already have an account? 
                <Link className="text-primary font-bold hover:underline ml-1" to="/login">Sign in</Link>
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer className="w-full opacity-60 mt-auto">
        <div className="max-w-[1200px] mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4 py-8 border-t border-outline-variant/10">
          <span className="font-body text-[11px] text-on-surface-variant tracking-wider uppercase">Alpha v1.2</span>
          <div className="flex gap-6">
            <a className="text-xs text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Policy</a>
            <a className="text-xs text-on-surface-variant hover:text-primary transition-colors" href="#">Terms</a>
            <a className="text-xs text-on-surface-variant hover:text-primary transition-colors" href="#">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Signup;
