const MAKS_BYTE = 10 * 1024 * 1024;
const TIPE_BOLEH = ["image/jpeg", "image/png", "image/webp", "image/gif"];

function jawab(status, isi) {
  return new Response(JSON.stringify(isi), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

export async function onRequestPost(context) {
  const apiKey = context.env.IMGBB_API_KEY;
  const firebaseApiKey =
    context.env.FIREBASE_API_KEY || context.env.PUBLIC_FIREBASE_API_KEY;
  const adminUids = context.env.ADMIN_UIDS;
  if (!apiKey?.trim() || !firebaseApiKey?.trim() || !adminUids?.trim()) {
    return jawab(500, { error: "Konfigurasi server belum lengkap." });
  }

  const authorization = context.request.headers.get("Authorization") || "";
  const tokenMatch = authorization.match(/^Bearer\s+(\S+)$/);
  const token = tokenMatch?.[1];
  if (!token || token.length > 4096) {
    return jawab(401, { error: "Harus login sebagai admin." });
  }

  let verifikasiResponse;
  try {
    verifikasiResponse = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseApiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken: token }),
        signal: AbortSignal.timeout(10_000),
      },
    );
  } catch {
    return jawab(502, { error: "Gagal memverifikasi login." });
  }

  if (!verifikasiResponse.ok) {
    return jawab(401, {
      error: "Sesi login tidak valid. Silakan login ulang.",
    });
  }

  let verifikasiData;
  try {
    verifikasiData = await verifikasiResponse.json();
  } catch {
    return jawab(401, {
      error: "Sesi login tidak valid. Silakan login ulang.",
    });
  }

  const uid = verifikasiData?.users?.[0]?.localId;
  if (typeof uid !== "string" || !uid) {
    return jawab(401, {
      error: "Sesi login tidak valid. Silakan login ulang.",
    });
  }

  const daftarAdmin = adminUids
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  if (!daftarAdmin.includes(uid)) {
    return jawab(403, { error: "Akun ini tidak diizinkan mengunggah." });
  }

  const contentLength = context.request.headers.get("Content-Length");
  if (contentLength !== null && Number(contentLength) > MAKS_BYTE + 1024 * 1024) {
    return jawab(413, { error: "Foto terlalu besar (maksimal 10 MB)." });
  }

  let formData;
  try {
    formData = await context.request.formData();
  } catch {
    return jawab(400, { error: "Data unggahan tidak valid." });
  }

  const imageFile = formData.get("image");
  if (
    !imageFile ||
    typeof imageFile.size !== "number" ||
    typeof imageFile.type !== "string"
  ) {
    return jawab(400, { error: "Tidak ada gambar." });
  }
  if (imageFile.size === 0 || imageFile.size > MAKS_BYTE) {
    return jawab(413, { error: "Foto terlalu besar (maksimal 10 MB)." });
  }
  if (!TIPE_BOLEH.includes(imageFile.type)) {
    return jawab(415, {
      error: "Format foto tidak didukung. Gunakan JPG, PNG, WebP, atau GIF.",
    });
  }

  const imgbbData = new FormData();
  imgbbData.append("image", imageFile);

  let imgbbResponse;
  try {
    imgbbResponse = await fetch(
      `https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        body: imgbbData,
        signal: AbortSignal.timeout(25_000),
      },
    );
  } catch {
    return jawab(502, {
      error: "Gagal mengunggah foto ke penyedia gambar.",
    });
  }

  if (!imgbbResponse.ok) {
    return jawab(502, {
      error: "Gagal mengunggah foto ke penyedia gambar.",
    });
  }

  let imgbbResult;
  try {
    imgbbResult = await imgbbResponse.json();
  } catch {
    return jawab(502, {
      error: "Gagal mengunggah foto ke penyedia gambar.",
    });
  }

  if (typeof imgbbResult?.data?.url !== "string" || !imgbbResult.data.url) {
    return jawab(502, {
      error: "Gagal mengunggah foto ke penyedia gambar.",
    });
  }

  return jawab(200, {
    success: true,
    data: { url: imgbbResult.data.url },
  });
}
