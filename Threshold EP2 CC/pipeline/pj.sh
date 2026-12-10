# usage: pj SHOT FILEID DATE SIG   (jpg previs frames); uses cwd = Threshold EP2 CC
pj(){ id="$2"; d="$3"; sig="$4"
  url="https://wavespeed-media.s3-accelerate.amazonaws.com/media/images/${id}.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAQ6TWJQ2TUI4YRO76%2F20261210%2Fus-west-1%2Fs3%2Faws4_request&X-Amz-Date=${d}&X-Amz-Expires=600&X-Amz-SignedHeaders=content-length%3Bcontent-type%3Bhost%3Bif-none-match&X-Amz-Signature=${sig}"
  code=$(curl -s -o /dev/null -w "%{http_code}" -X PUT -H "Content-Type: image/jpeg" -H "If-None-Match: *" --data-binary @"previs_frames/$1.jpg" "$url")
  echo "$1 $code"; [ "$code" = 200 ] && printf "%s\t%s\n" "$1" "https://d2h7xmz5gqybh9.cloudfront.net/media/images/${id}.jpg" >> pipeline/upload_manifest.tsv; }
