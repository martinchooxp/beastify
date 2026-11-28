#![warn(clippy::all, rust_2018_idioms)]

pub mod app;
pub use app::MrBeastfyApp;
#[cfg(target_arch = "wasm32")]
pub use app::worker_entry;
