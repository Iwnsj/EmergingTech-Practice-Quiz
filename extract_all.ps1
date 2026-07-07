Add-Type -AssemblyName System.IO.Compression.FileSystem

$files = @(
    "c:\Users\Hans Valenino\Desktop\Emerging Tech Quiz\Lesson\Chapter 1.pptx",
    "c:\Users\Hans Valenino\Desktop\Emerging Tech Quiz\Lesson\Chapter 2.pptx",
    "c:\Users\Hans Valenino\Desktop\Emerging Tech Quiz\Lesson\Chapter 3.pptx"
)

foreach ($Path in $files) {
    Write-Host "`n`n########## FILE: $Path ##########`n"
    $zip = [System.IO.Compression.ZipFile]::OpenRead($Path)
    $entries = $zip.Entries | Where-Object { $_.FullName -like 'ppt/slides/slide*.xml' } | Sort-Object { [int]($_.Name -replace '[^0-9]','') }

    foreach ($entry in $entries) {
        $stream = $entry.Open()
        $reader = New-Object System.IO.StreamReader($stream)
        $content = $reader.ReadToEnd()
        $reader.Close()
        $stream.Close()

        $xml = [xml]$content
        $nsmgr = New-Object System.Xml.XmlNamespaceManager($xml.NameTable)
        $nsmgr.AddNamespace("a", "http://schemas.openxmlformats.org/drawingml/2006/main")

        $texts = $xml.SelectNodes("//a:t", $nsmgr)
        Write-Host "=== SLIDE: $($entry.Name) ==="
        foreach ($t in $texts) {
            Write-Host $t.InnerText
        }
    }
    $zip.Dispose()
}
